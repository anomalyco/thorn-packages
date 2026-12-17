const libc = thorn.import("libc", { platform: "linux-amd64" })
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported bun platform")
const version = thorn.version

export default thorn.build({
  name: "bun",
  version,
  requires: mac ? [] : [libc],
  source: mac ? {
    url: `https://github.com/oven-sh/bun/releases/download/bun-v${version}/bun-darwin-aarch64.zip`,
  } : {
    url: `https://github.com/oven-sh/bun/releases/download/bun-v${version}/bun-linux-x64-baseline.zip`,
  },
  script: `
    mkdir -p "$out/bin"
    cp bun "$out/bin/"
    chmod +x "$out/bin/bun"
    ln -s bun "$out/bin/bunx"
  `,
})
