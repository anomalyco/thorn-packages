export default thorn.build({
  name: "just-bin",
  version: "1.59.0",
  source: {
    url: "https://github.com/casey/just/releases/download/1.59.0/just-1.59.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "409044617b6f06517c1035e55ca38c8c856ff8b650e41bc2aa1ef82d5903a23e",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp just "$out/bin/just"
    chmod 755 "$out/bin/just"
  `,
})
