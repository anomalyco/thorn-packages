if (thorn.platform !== "linux-amd64") throw new Error(`minikube is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "minikube",
  version: "1.39.0",
  source: {
    url: "https://github.com/kubernetes/minikube/releases/download/v1.39.0/minikube-linux-amd64",
    sha256: "b738496da01be06bbaf80c688f57ce25acd3849fbb518155f3a88e03ef555aa4",
    file: "minikube",
  },
  tools: [coreutils],
  script: `
    install -Dm755 minikube "$out/bin/minikube"
  `,
})
