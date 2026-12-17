if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`prometheus is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version
const source = {
  url: `https://codeload.github.com/prometheus/prometheus/tar.gz/refs/tags/v${version}`,
}

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "prometheus-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6", GOTOOLCHAIN: "local" },
  script: `
    GOMODCACHE="$out" GOFLAGS=-modcacherw go mod download
  `,
})

// Compile offline from the fetched dependencies.
export default thorn.build({
  name: "prometheus",
  version,
  source,
  tools: [go],
  env: { DEPS: deps.path(), CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `
    export GOMODCACHE="$DEPS" GOPROXY=off GOTOOLCHAIN=local GOFLAGS=-mod=mod
    mkdir -p "$out/bin" "$out/share/licenses/prometheus"
    go build -trimpath -buildvcs=false -o "$out/bin/prometheus" ./cmd/prometheus
    go build -trimpath -buildvcs=false -o "$out/bin/promtool" ./cmd/promtool
    cp LICENSE NOTICE "$out/share/licenses/prometheus/"
  `,
})
