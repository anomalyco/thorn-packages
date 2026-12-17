const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported starship platform")
const version = thorn.version

export default thorn.build({
  name: "starship",
  version,
  source: mac ? {
    url: `https://github.com/starship/starship/releases/download/v${version}/starship-aarch64-apple-darwin.tar.gz`,
    strip: 0,
  } : {
    url: `https://github.com/starship/starship/releases/download/v${version}/starship-x86_64-unknown-linux-musl.tar.gz`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp starship "$out/bin/starship"
    chmod 755 "$out/bin/starship"
  `,
})
