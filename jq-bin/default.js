const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported jq-bin platform")

export default thorn.build({
  name: "jq-bin",
  version: "1.8.2",
  source: mac ? {
    url: "https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-macos-arm64",
    sha256: "2d75340ba57a4b4b4c8708a21c2dc8e958a48aaa8bba13b27f77f6e4c0eca07e",
    file: "jq",
  } : {
    url: "https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-linux-amd64",
    sha256: "b1c22172dd303f3be49e935aa56aa48a8b7a46e0bc838b4997d3bb451495870f",
    file: "jq",
  },
  script: `
    mkdir -p "$out/bin"
    cp jq "$out/bin/jq"
    chmod 755 "$out/bin/jq"
  `,
})
