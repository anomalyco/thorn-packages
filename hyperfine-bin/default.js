const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`unsupported hyperfine-bin platform ${thorn.platform}`)
const file = mac ? `hyperfine-v${version}-aarch64-apple-darwin.tar.gz` : `hyperfine-v${version}-x86_64-unknown-linux-musl.tar.gz`

export default thorn.build({
  name: "hyperfine-bin",
  version,
  source: {
    url: `https://github.com/sharkdp/hyperfine/releases/download/v${version}/${file}`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp hyperfine "$out/bin/hyperfine"
    chmod 755 "$out/bin/hyperfine"
    mkdir -p "$out/share/licenses/hyperfine-bin"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/hyperfine-bin/"
  `,
})
