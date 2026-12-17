// Bun's source build needs Zig plus a custom LLVM/WebKit build (Bun's build
// scripts fetch prebuilt Zig, patched LLVM and WebKit artifacts over the
// network). Thorn has no Zig/LLVM/WebKit bootstrap toolchain and sandbox builds
// cannot download them, so Bun is distributed as a prebuilt binary.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported bun-bin platform")
const version = thorn.version

export default thorn.build({
  name: "bun-bin",
  version,
  requires: mac ? [] : [libc],
  source: mac ? {
    url: `https://github.com/oven-sh/bun/releases/download/bun-v${version}/bun-darwin-aarch64.zip`,
  } : {
    // The baseline (non-AVX2) build, so OpenCode's linux-x64-baseline target matches.
    url: `https://github.com/oven-sh/bun/releases/download/bun-v${version}/bun-linux-x64-baseline.zip`,
  },
  script: `
    mkdir -p "$out/bin"
    cp bun "$out/bin/"
    chmod +x "$out/bin/bun"
    ln -s bun "$out/bin/bunx"
  `,
})
