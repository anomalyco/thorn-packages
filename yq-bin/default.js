const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`yq-bin is not available for ${thorn.platform}`)

export default thorn.build({
  name: "yq-bin",
  version,
  source: mac ? {
    url: `https://github.com/mikefarah/yq/releases/download/v${version}/yq_darwin_arm64`,
    file: "yq",
  } : {
    url: `https://github.com/mikefarah/yq/releases/download/v${version}/yq_linux_amd64`,
    file: "yq",
  },
  script: `
    mkdir -p "$out/bin"
    cp yq "$out/bin/yq"
    chmod 755 "$out/bin/yq"
  `,
})
