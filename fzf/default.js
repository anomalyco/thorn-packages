const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported fzf platform")

export default thorn.build({
  name: "fzf",
  version,
  source: {
    url: `https://github.com/junegunn/fzf/releases/download/v${version}/fzf-${version}-${mac ? "darwin_arm64" : "linux_amd64"}.tar.gz`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp fzf "$out/bin/fzf"
    chmod 755 "$out/bin/fzf"
  `,
})
