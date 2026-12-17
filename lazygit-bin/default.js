const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported lazygit-bin platform")

export default thorn.build({
  name: "lazygit-bin",
  version,
  source: {
    url: `https://github.com/jesseduffield/lazygit/releases/download/v${version}/lazygit_${version}_${mac ? "darwin_arm64" : "linux_x86_64"}.tar.gz`,
    checksums: `https://github.com/jesseduffield/lazygit/releases/download/v${version}/checksums.txt`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp lazygit "$out/bin/lazygit"
    chmod 755 "$out/bin/lazygit"
    mkdir -p "$out/share/licenses/lazygit-bin"
    cp LICENSE "$out/share/licenses/lazygit-bin/"
  `,
})
