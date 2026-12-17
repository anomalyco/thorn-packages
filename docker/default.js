const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`docker builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const source = {
  url: `https://codeload.github.com/docker/cli/tar.gz/refs/tags/v${version}`,
}

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "docker-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    cp vendor.mod go.mod
    cp vendor.sum go.sum
    mkdir -p "$out"
    GOMODCACHE="$out" GOSUMDB=off GOTOOLCHAIN=local GOFLAGS="-mod=mod -modcacherw" go mod download
    find "$out/cache/download" -name list -exec rm -f {} +
    find "$out/cache/download" -name '*.lock' -exec rm -f {} +
  `,
})

// Compile offline from the fetched dependencies.
export default thorn.build({
  name: "docker",
  version,
  source,
  tools: [go],
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    cp vendor.mod go.mod
    cp vendor.sum go.sum
    mkdir -p "$out/bin" "$out/share/licenses/docker"
    GOMODCACHE="$DEPS" GOSUMDB=off GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local go build -trimpath -buildvcs=false -tags "osusergo netgo" -ldflags="-X github.com/docker/cli/cli/version.Version=${version}" -o "$out/bin/docker" ./cmd/docker
    cp LICENSE NOTICE "$out/share/licenses/docker/"
  `,
})
