const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported zoxide-bin platform")

export default thorn.build({
  name: "zoxide-bin",
  version: "0.11.0",
  source: mac ? {
    url: "https://github.com/ajeetdsouza/zoxide/releases/download/v0.11.0/zoxide-0.11.0-aarch64-apple-darwin.tar.gz",
    sha256: "9839424d03dd917b1042f5a2382d23f8681d190542a3983c81a653265db3b1a8",
    strip: 0,
  } : {
    url: "https://github.com/ajeetdsouza/zoxide/releases/download/v0.11.0/zoxide-0.11.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "566b8401ac2bf1bb8e3c7f823fc7061624b86ad330862ba99bcebd478dce19b0",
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
