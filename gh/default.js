const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`gh builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const source = {
  url: `https://codeload.github.com/cli/cli/tar.gz/refs/tags/v${version}`,
}

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "gh-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out"
    GOMODCACHE="$out" GOSUMDB=off GOTOOLCHAIN=local GOFLAGS=-modcacherw go mod download
    find "$out/cache/download" -name list -exec rm -f {} +
    find "$out/cache/download" -name '*.lock' -exec rm -f {} +
  `,
})

// Compile offline from the fetched dependencies.
export default thorn.build({
  name: "gh",
  version,
  source,
  tools: [go],
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/gh"
    GOMODCACHE="$DEPS" GOSUMDB=off GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local go build -mod=mod -trimpath -buildvcs=false -ldflags "-X github.com/cli/cli/v2/internal/build.Version=${version}" -o "$out/bin/gh" ./cmd/gh
    cp LICENSE "$out/share/licenses/gh/"
  `,
})
