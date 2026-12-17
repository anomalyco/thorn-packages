const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported deno platform")
const version = thorn.version

export default thorn.build({
  name: "deno",
  version,
  source: mac ? {
    url: `https://github.com/denoland/deno/releases/download/v${version}/deno-aarch64-apple-darwin.zip`,
    strip: 0,
  } : {
    url: `https://github.com/denoland/deno/releases/download/v${version}/deno-x86_64-unknown-linux-gnu.zip`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp deno "$out/bin/"
    chmod +x "$out/bin/deno"
  `,
})
