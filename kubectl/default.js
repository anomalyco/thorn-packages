if (thorn.platform !== "linux-amd64") throw new Error(`kubectl is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "kubectl",
  version,
  source: {
    url: `https://dl.k8s.io/release/v${version}/bin/linux/amd64/kubectl`,
    file: "kubectl",
  },
  tools: [coreutils],
  script: `
    install -Dm755 kubectl "$out/bin/kubectl"
  `,
})
