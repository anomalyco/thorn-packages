const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported zoxide-bin platform")
const version = thorn.version

export default thorn.build({
  name: "zoxide-bin",
  version,
  source: mac ? {
    url: `https://github.com/ajeetdsouza/zoxide/releases/download/v${version}/zoxide-${version}-aarch64-apple-darwin.tar.gz`,
    strip: 0,
  } : {
    url: `https://github.com/ajeetdsouza/zoxide/releases/download/v${version}/zoxide-${version}-x86_64-unknown-linux-musl.tar.gz`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp zoxide "$out/bin/zoxide"
    chmod 755 "$out/bin/zoxide"
    mkdir -p "$out/share/licenses/zoxide-bin"
    cp LICENSE "$out/share/licenses/zoxide-bin/"
  `,
})
