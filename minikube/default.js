if (thorn.platform !== "linux-amd64") throw new Error(`minikube is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "minikube",
  version,
  source: {
    url: `https://github.com/kubernetes/minikube/releases/download/v${version}/minikube-linux-amd64`,
    file: "minikube",
  },
  tools: [coreutils],
  script: `
    install -Dm755 minikube "$out/bin/minikube"
  `,
})
