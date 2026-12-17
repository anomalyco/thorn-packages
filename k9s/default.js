if (thorn.platform !== "linux-amd64") throw new Error(`k9s is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "k9s",
  version,
  source: {
    url: `https://github.com/derailed/k9s/releases/download/v${version}/k9s_Linux_amd64.tar.gz`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 k9s "$out/bin/k9s"
    mkdir -p "$out/share/licenses/k9s"
    cp LICENSE "$out/share/licenses/k9s/"
  `,
})
