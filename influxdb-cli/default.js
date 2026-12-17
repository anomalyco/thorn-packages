if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`influxdb-cli is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "influxdb-cli",
  version,
  source: {
    url: `https://codeload.github.com/influxdata/influx-cli/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/influxdb-cli"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X main.version=${version}" -o "$out/bin/influx" ./cmd/influx
    cp LICENSE "$out/share/licenses/influxdb-cli/"
  `,
})
