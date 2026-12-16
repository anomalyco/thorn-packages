export default thorn.build({
  name: "zoxide-bin",
  version: "0.11.0",
  source: {
    url: "https://github.com/ajeetdsouza/zoxide/releases/download/v0.11.0/zoxide-0.11.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "566b8401ac2bf1bb8e3c7f823fc7061624b86ad330862ba99bcebd478dce19b0",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp zoxide "$out/bin/zoxide"
    chmod 755 "$out/bin/zoxide"
  `,
})
