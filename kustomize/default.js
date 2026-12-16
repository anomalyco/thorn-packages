if (thorn.platform !== "linux-amd64") throw new Error(`kustomize is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "kustomize",
  version: "5.8.3",
  source: {
    url: "https://github.com/kubernetes-sigs/kustomize/releases/download/kustomize%2Fv5.8.3/kustomize_v5.8.3_linux_amd64.tar.gz",
    sha256: "cb9e31198d3f63b44848bd0afc4c8efc56e6cfef9c93a4a39a211940e6decd61",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 kustomize "$out/bin/kustomize"
  `,
})
