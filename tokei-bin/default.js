if (thorn.platform !== "linux-amd64") throw new Error(`tokei-bin is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "tokei-bin",
  version,
  source: {
    url: `https://github.com/XAMPPRocky/tokei/releases/download/v${version}/tokei-x86_64-unknown-linux-musl.tar.gz`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp tokei "$out/bin/tokei"
    chmod 755 "$out/bin/tokei"
  `,
})
