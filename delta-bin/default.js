const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`unsupported delta-bin platform ${thorn.platform}`)
const file = mac ? `delta-${version}-aarch64-apple-darwin.tar.gz` : `delta-${version}-x86_64-unknown-linux-musl.tar.gz`

export default thorn.build({
  name: "delta-bin",
  version,
  source: {
    url: `https://github.com/dandavison/delta/releases/download/${version}/${file}`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp delta "$out/bin/delta"
    chmod 755 "$out/bin/delta"
    mkdir -p "$out/share/licenses/delta-bin"
    cp LICENSE "$out/share/licenses/delta-bin/"
  `,
})
