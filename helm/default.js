if (thorn.platform !== "linux-amd64") throw new Error(`helm is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "helm",
  version: "4.3.3",
  source: {
    url: "https://get.helm.sh/helm-v4.3.3-linux-amd64.tar.gz",
    sha256: "6cdf79e68da335e67f615c89c9ff090ff4733dbfef5ee8fd5f93ffbdd7460656",
  },
  tools: [coreutils],
  script: `
    install -Dm755 helm "$out/bin/helm"
    mkdir -p "$out/share/licenses/helm"
    cp LICENSE "$out/share/licenses/helm/"
  `,
})
