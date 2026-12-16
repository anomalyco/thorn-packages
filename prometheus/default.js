if (thorn.platform !== "linux-amd64") throw new Error(`prometheus is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "prometheus",
  version: "3.17.0",
  source: {
    url: "https://github.com/prometheus/prometheus/releases/download/v3.17.0/prometheus-3.17.0.linux-amd64.tar.gz",
    sha256: "9a73a05033c76ccec9dba2285eabdd897d347186908fa79417356f915fdb9427",
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 prometheus promtool "$out/bin/"
    mkdir -p "$out/share/licenses/prometheus"
    cp LICENSE NOTICE "$out/share/licenses/prometheus/"
  `,
})
