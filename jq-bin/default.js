const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported jq-bin platform")

export default thorn.build({
  name: "jq-bin",
  version,
  source: {
    url: `https://github.com/jqlang/jq/releases/download/jq-${version}/jq-${mac ? "macos-arm64" : "linux-amd64"}`,
    checksums: `https://github.com/jqlang/jq/releases/download/jq-${version}/sha256sum.txt`,
    file: "jq",
  },
  script: `
    mkdir -p "$out/bin"
    cp jq "$out/bin/jq"
    chmod 755 "$out/bin/jq"
  `,
})
