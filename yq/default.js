const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported yq platform")

export default thorn.build({
  name: "yq",
  version: "4.55.1",
  source: mac ? {
    url: "https://github.com/mikefarah/yq/releases/download/v4.55.1/yq_darwin_arm64",
    sha256: "62907c8dd0e5b1679716271c7f9b1e21f09678f0a2d3b02cbad27d86b3189c13",
    file: "yq",
  } : {
    url: "https://github.com/mikefarah/yq/releases/download/v4.55.1/yq_linux_amd64",
    sha256: "6e92be74575f4a03255b0aff9f7fcba37071a26c955387d4f62ca21ed4e190e9",
    file: "yq",
  },
  script: `
    mkdir -p "$out/bin"
    cp yq "$out/bin/yq"
    chmod 755 "$out/bin/yq"
  `,
})
