export default thorn.build({
  name: "lazygit-bin",
  version: "0.68.0",
  source: {
    url: "https://github.com/jesseduffield/lazygit/releases/download/v0.68.0/lazygit_0.68.0_linux_x86_64.tar.gz",
    sha256: "a6d8b2b1e193f5a51cd69d7f33009d38842e57740a38099deb0a2865cd7c58a4",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp lazygit "$out/bin/lazygit"
    chmod 755 "$out/bin/lazygit"
  `,
})
