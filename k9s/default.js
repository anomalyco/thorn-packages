if (thorn.platform !== "linux-amd64") throw new Error(`k9s is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "k9s",
  version: "0.60.0",
  source: {
    url: "https://github.com/derailed/k9s/releases/download/v0.60.0/k9s_Linux_amd64.tar.gz",
    sha256: "5a85507b091a02d5891c90c2265d94f3ceb87b37bd9104f463fb919e7d71c53d",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 k9s "$out/bin/k9s"
    mkdir -p "$out/share/licenses/k9s"
    cp LICENSE "$out/share/licenses/k9s/"
  `,
})
