const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`unsupported fd-bin platform ${thorn.platform}`)
const file = mac ? `fd-v${version}-aarch64-apple-darwin.tar.gz` : `fd-v${version}-x86_64-unknown-linux-musl.tar.gz`

export default thorn.build({
  name: "fd-bin",
  version,
  source: {
    url: `https://github.com/sharkdp/fd/releases/download/v${version}/${file}`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp fd "$out/bin/fd"
    chmod 755 "$out/bin/fd"
    mkdir -p "$out/share/licenses/fd-bin"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/fd-bin/"
  `,
})
