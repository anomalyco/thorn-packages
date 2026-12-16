if (thorn.platform !== "linux-amd64") throw new Error(`kubectl is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "kubectl",
  version: "1.37.4",
  source: {
    url: "https://dl.k8s.io/release/v1.37.4/bin/linux/amd64/kubectl",
    sha256: "dbb78632a3ce9f64c5dbe98bf4200d3063ef67f806745cdf95caf0e1497f4ca8",
    file: "kubectl",
  },
  tools: [coreutils],
  script: `
    install -Dm755 kubectl "$out/bin/kubectl"
  `,
})
