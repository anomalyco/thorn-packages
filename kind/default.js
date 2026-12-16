if (thorn.platform !== "linux-amd64") throw new Error(`kind is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "kind",
  version: "0.33.0",
  source: {
    url: "https://github.com/kubernetes-sigs/kind/releases/download/v0.33.0/kind-linux-amd64",
    sha256: "aee6151561422756b764a4ae28e7f44cda5af5a9eead3cc9985112b1de8d8e0d",
    file: "kind",
  },
  tools: [coreutils],
  script: `
    install -Dm755 kind "$out/bin/kind"
  `,
})
