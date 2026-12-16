const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported just-bin platform")

export default thorn.build({
  name: "just-bin",
  version: "1.59.0",
  source: mac ? {
    url: "https://github.com/casey/just/releases/download/1.59.0/just-1.59.0-aarch64-apple-darwin.tar.gz",
    sha256: "6574cea774ed4cae12e24b6aa11857de33e80dab4667cf628fd5840df96a2a9d",
    strip: 0,
  } : {
    url: "https://github.com/casey/just/releases/download/1.59.0/just-1.59.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "409044617b6f06517c1035e55ca38c8c856ff8b650e41bc2aa1ef82d5903a23e",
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
