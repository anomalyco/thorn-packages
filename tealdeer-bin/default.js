const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported tealdeer-bin platform")

export default thorn.build({
  name: "tealdeer-bin",
  version: "1.9.1",
  source: mac ? {
    url: "https://github.com/tealdeer-rs/tealdeer/releases/download/v1.9.1/tealdeer-macos-aarch64",
    sha256: "5c0a088880d83faf098e2716abbc373a5607addf76a7e1b7ebbe206bde4ebd35",
    file: "tldr",
  } : {
    url: "https://github.com/tealdeer-rs/tealdeer/releases/download/v1.9.1/tealdeer-linux-x86_64-musl",
    sha256: "5a9c3f0691b9cf375ee5c99de802885f3d50498cf686a539e2ddda028eb6b4f6",
    file: "tldr",
  },
  script: `
    mkdir -p "$out/bin"
    cp tldr "$out/bin/tldr"
    chmod 755 "$out/bin/tldr"
  `,
})
