const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const linux = thorn.platform === "linux-amd64"
if (!mac && !linux) throw new Error(`ripgrep-bin has no prebuilt archive for ${thorn.platform}; ripgrep builds from source on linux-amd64`)

const target = mac ? "aarch64-apple-darwin" : "x86_64-unknown-linux-musl"
const archive = `https://github.com/BurntSushi/ripgrep/releases/download/${version}/ripgrep-${version}-${target}.tar.gz`

export default thorn.build({
  name: "ripgrep-bin",
  version,
  source: { url: archive, checksums: `${archive}.sha256` },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/ripgrep-bin"
    cp rg "$out/bin/rg"
    chmod 755 "$out/bin/rg"
    cp COPYING LICENSE-MIT UNLICENSE "$out/share/licenses/ripgrep-bin/"
  `,
})
