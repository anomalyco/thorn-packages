if (thorn.platform !== "linux-amd64") throw new Error(`kind is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "kind",
  version,
  source: {
    url: `https://github.com/kubernetes-sigs/kind/releases/download/v${version}/kind-linux-amd64`,
    file: "kind",
  },
  tools: [coreutils],
  script: `
    install -Dm755 kind "$out/bin/kind"
  `,
})
