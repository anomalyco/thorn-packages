if (thorn.platform !== "linux-amd64") throw new Error(`influxdb-cli is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "influxdb-cli",
  version,
  source: {
    url: `https://dl.influxdata.com/influxdb/releases/influxdb2-client-${version}-linux-amd64.tar.gz`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 influx "$out/bin/"
    mkdir -p "$out/share/licenses/influxdb-cli"
    cp LICENSE "$out/share/licenses/influxdb-cli/"
  `,
})
