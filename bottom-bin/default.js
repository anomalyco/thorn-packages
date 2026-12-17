const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`unsupported bottom-bin platform ${thorn.platform}`)
const file = mac ? `bottom_aarch64-apple-darwin.tar.gz` : `bottom_x86_64-unknown-linux-musl.tar.gz`

export default thorn.build({
  name: "bottom-bin",
  version,
  source: {
    url: `https://github.com/ClementTsang/bottom/releases/download/${version}/${file}`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp btm "$out/bin/btm"
    chmod 755 "$out/bin/btm"
  `,
})
