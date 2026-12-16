const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported deno platform")

export default thorn.build({
  name: "deno",
  version: "2.9.9",
  source: mac ? {
    url: "https://github.com/denoland/deno/releases/download/v2.9.9/deno-aarch64-apple-darwin.zip",
    sha256: "09a92f9c78ae8f6215631156dd5585f038aa81f9e20d185d6f8a7dcfe925e17f",
    strip: 0,
  } : {
    url: "https://github.com/denoland/deno/releases/download/v2.9.9/deno-x86_64-unknown-linux-gnu.zip",
    sha256: "96d071a7efe3104f3aab665ea4cfd7be8268a9b0e1ecdb4648b0108da91dd909",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp deno "$out/bin/"
    chmod +x "$out/bin/deno"
  `,
})
