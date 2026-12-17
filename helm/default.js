if (thorn.platform !== "linux-amd64") throw new Error(`helm is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "helm",
  version,
  source: {
    url: `https://get.helm.sh/helm-v${version}-linux-amd64.tar.gz`,
  },
  tools: [coreutils],
  script: `
    install -Dm755 helm "$out/bin/helm"
    mkdir -p "$out/share/licenses/helm"
    cp LICENSE "$out/share/licenses/helm/"
  `,
})
