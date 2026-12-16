export default thorn.build({
  name: "fzf",
  version: "0.76.0",
  source: {
    url: "https://github.com/junegunn/fzf/releases/download/v0.76.0/fzf-0.76.0-linux_amd64.tar.gz",
    sha256: "7eb7b8db41cd3d996979cc816e79221613aa841ab895943b4156fca44177d4a5",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp fzf "$out/bin/fzf"
    chmod 755 "$out/bin/fzf"
  `,
})
