const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported uv-bin platform")
const version = thorn.version

export default thorn.build({
  name: "uv-bin",
  version,
  source: mac ? {
    url: `https://github.com/astral-sh/uv/releases/download/${version}/uv-aarch64-apple-darwin.tar.gz`,
  } : {
    url: `https://github.com/astral-sh/uv/releases/download/${version}/uv-x86_64-unknown-linux-musl.tar.gz`,
  },
  script: `
    mkdir -p "$out/bin"
    cp uv uvx "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
