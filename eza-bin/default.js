if (thorn.platform !== "linux-amd64") throw new Error(`eza-bin is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "eza-bin",
  version: "0.23.5",
  source: {
    url: "https://github.com/eza-community/eza/releases/download/v0.23.5/eza_x86_64-unknown-linux-musl.tar.gz",
    sha256: "e06eebab74b73d6b7d51a796a353824b001bea82df077706382e100815d28904",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp eza "$out/bin/eza"
    chmod 755 "$out/bin/eza"
  `,
})
