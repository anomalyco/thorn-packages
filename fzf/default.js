const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`fzf builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const source = {
  url: `https://codeload.github.com/junegunn/fzf/tar.gz/refs/tags/v${version}`,
}

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "fzf-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out"
    GOMODCACHE="$out" GOSUMDB=off GOTOOLCHAIN=local GOFLAGS=-modcacherw go mod download
    find "$out/cache/download" -name list -exec rm -f {} +
    find "$out/cache/download" -name '*.lock' -exec rm -f {} +
  `,
})

// Compile offline from the fetched dependencies.
export default thorn.build({
  name: "fzf",
  version,
  source,
  tools: [go],
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/fzf"
    GOMODCACHE="$DEPS" GOSUMDB=off GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local go build -trimpath -buildvcs=false -ldflags="-s -w -X main.version=${version}" -o "$out/bin/fzf" .
    cp LICENSE "$out/share/licenses/fzf/"
  `,
})
