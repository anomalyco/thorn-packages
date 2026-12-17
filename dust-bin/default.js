const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`unsupported dust-bin platform ${thorn.platform}`)
const file = mac ? `dust-v${version}-aarch64-apple-darwin.tar.gz` : `dust-v${version}-x86_64-unknown-linux-musl.tar.gz`

export default thorn.build({
  name: "dust-bin",
  version,
  source: {
    url: `https://github.com/bootandy/dust/releases/download/v${version}/${file}`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp dust "$out/bin/dust"
    chmod 755 "$out/bin/dust"
    mkdir -p "$out/share/licenses/dust-bin"
    cp LICENSE "$out/share/licenses/dust-bin/"
  `,
})
