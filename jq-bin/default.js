export default thorn.build({
  name: "jq-bin",
  version: "1.8.2",
  source: {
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
