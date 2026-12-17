if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`prometheus is not available for ${thorn.platform}`)
// Upstream's repository omits its generated web UI assets; the default build serves
// them from ./web/ui when present rather than embedding them with builtinassets.
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "prometheus",
  version,
  source: {
    url: `https://codeload.github.com/prometheus/prometheus/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/prometheus"
    go build -mod=mod -trimpath -buildvcs=false -o "$out/bin/prometheus" ./cmd/prometheus
    go build -mod=mod -trimpath -buildvcs=false -o "$out/bin/promtool" ./cmd/promtool
    cp LICENSE NOTICE "$out/share/licenses/prometheus/"
  `,
})
