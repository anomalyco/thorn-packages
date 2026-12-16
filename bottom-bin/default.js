export default thorn.build({
  name: "bottom-bin",
  version: "0.15.0",
  source: {
    url: "https://github.com/ClementTsang/bottom/releases/download/0.15.0/bottom_x86_64-unknown-linux-musl.tar.gz",
    sha256: "c66d6a0148102f107800919cd0ff6cce8767ae998f3c954b72e37a7f769e3ae2",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp btm "$out/bin/btm"
    chmod 755 "$out/bin/btm"
  `,
})
