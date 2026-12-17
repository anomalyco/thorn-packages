const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported just-bin platform")
const version = thorn.version

export default thorn.build({
  name: "just-bin",
  version,
  source: mac ? {
    url: `https://github.com/casey/just/releases/download/${version}/just-${version}-aarch64-apple-darwin.tar.gz`,
    strip: 0,
  } : {
    url: `https://github.com/casey/just/releases/download/${version}/just-${version}-x86_64-unknown-linux-musl.tar.gz`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp just "$out/bin/just"
    chmod 755 "$out/bin/just"
    mkdir -p "$out/share/licenses/just-bin"
    cp LICENSE "$out/share/licenses/just-bin/"
  `,
})
