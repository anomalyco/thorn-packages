const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported lazygit-bin platform")

export default thorn.build({
  name: "lazygit-bin",
  version: "0.68.0",
  source: mac ? {
    url: "https://github.com/jesseduffield/lazygit/releases/download/v0.68.0/lazygit_0.68.0_darwin_arm64.tar.gz",
    sha256: "fe9fec74347dd42eb82d89c85ad0cfc8182b127d64ab1abc10168ae5c810862e",
    strip: 0,
  } : {
    url: "https://github.com/jesseduffield/lazygit/releases/download/v0.68.0/lazygit_0.68.0_linux_x86_64.tar.gz",
    sha256: "a6d8b2b1e193f5a51cd69d7f33009d38842e57740a38099deb0a2865cd7c58a4",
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
