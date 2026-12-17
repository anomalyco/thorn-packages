if (thorn.platform !== "linux-amd64") throw new Error(`prometheus is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "prometheus",
  version,
  source: {
    url: `https://github.com/prometheus/prometheus/releases/download/v${version}/prometheus-${version}.linux-amd64.tar.gz`,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 prometheus promtool "$out/bin/"
    mkdir -p "$out/share/licenses/prometheus"
    cp LICENSE NOTICE "$out/share/licenses/prometheus/"
  `,
})
