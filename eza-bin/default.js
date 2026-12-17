const version = thorn.version
if (thorn.platform !== "linux-amd64") throw new Error(`eza-bin is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "eza-bin",
  version,
  source: {
    url: `https://github.com/eza-community/eza/releases/download/v${version}/eza_x86_64-unknown-linux-musl.tar.gz`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp eza "$out/bin/eza"
    chmod 755 "$out/bin/eza"
  `,
})
