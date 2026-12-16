const libc = thorn.import("libc", { platform: "linux-amd64" })
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported bun platform")

export default thorn.build({
  name: "bun",
  version: "1.4.4",
  requires: mac ? [] : [libc],
  source: mac ? {
    url: "https://github.com/oven-sh/bun/releases/download/bun-v1.4.4/bun-darwin-aarch64.zip",
    sha256: "c240d7f0ccb90c263a849fcdb09b7ee62630d921348ed6aafda86b9d577bc510",
  } : {
    url: "https://github.com/oven-sh/bun/releases/download/bun-v1.4.4/bun-linux-x64-baseline.zip",
    sha256: "e0446eb55995772eb9894bebae9a6be368d985a8b9271ee124486f9946eedd76",
  },
  script: `
    mkdir -p "$out/bin"
    cp bun "$out/bin/"
    chmod +x "$out/bin/bun"
    ln -s bun "$out/bin/bunx"
  `,
})
