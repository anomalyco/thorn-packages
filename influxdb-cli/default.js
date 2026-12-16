if (thorn.platform !== "linux-amd64") throw new Error(`influxdb-cli is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "influxdb-cli",
  version: "2.7.5",
  source: {
    url: "https://dl.influxdata.com/influxdb/releases/influxdb2-client-2.7.5-linux-amd64.tar.gz",
    sha256: "496dffcd70bed2bb3dc3d614e3d9c97e312e092dfe0577d332027566bbb7d8cd",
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
