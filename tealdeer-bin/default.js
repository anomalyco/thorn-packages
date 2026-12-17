const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported tealdeer-bin platform")
const version = thorn.version

export default thorn.build({
  name: "tealdeer-bin",
  version,
  source: mac ? {
    url: `https://github.com/tealdeer-rs/tealdeer/releases/download/v${version}/tealdeer-macos-aarch64`,
    file: "tldr",
  } : {
    url: `https://github.com/tealdeer-rs/tealdeer/releases/download/v${version}/tealdeer-linux-x86_64-musl`,
    file: "tldr",
  },
  script: `
    mkdir -p "$out/bin"
    cp tldr "$out/bin/tldr"
    chmod 755 "$out/bin/tldr"
  `,
})
