const libc = thorn.import("libc", { platform: "linux-amd64" })
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported bun platform")

export default thorn.build({
  name: "bun",
  version: "1.4.5",
  requires: mac ? [] : [libc],
  source: mac ? {
    url: "https://github.com/oven-sh/bun/releases/download/bun-v1.4.5/bun-darwin-aarch64.zip",
    sha256: "b5d6bc2e13caf14e57c89661e89efd073ff16165b41bfe43882616410609cd10",
  } : {
    url: "https://github.com/oven-sh/bun/releases/download/bun-v1.4.5/bun-linux-x64-baseline.zip",
    sha256: "dcb23a18a1c2fff12d57bcef696dbbb42eb67fde29f43816ecb595459a24c463",
  },
  script: `
    mkdir -p "$out/bin"
    cp bun "$out/bin/"
    chmod +x "$out/bin/bun"
    ln -s bun "$out/bin/bunx"
  `,
})
