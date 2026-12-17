const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`unsupported bat-bin platform ${thorn.platform}`)
const file = mac ? `bat-v${version}-aarch64-apple-darwin.tar.gz` : `bat-v${version}-x86_64-unknown-linux-musl.tar.gz`

export default thorn.build({
  name: "bat-bin",
  version,
  source: {
    url: `https://github.com/sharkdp/bat/releases/download/v${version}/${file}`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp bat "$out/bin/bat"
    chmod 755 "$out/bin/bat"
    mkdir -p "$out/share/licenses/bat-bin"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/bat-bin/"
  `,
})
