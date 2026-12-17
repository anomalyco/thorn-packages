if (thorn.platform !== "linux-amd64") throw new Error(`zig-bin is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

// Prebuilt because Zig compiles itself with LLVM/libLLVM development libraries
// and a prebuilt Zig or full LLVM bootstrap; clang-bootstrap only ships runtime
// clang/lld binaries without headers or static libraries, and Thorn has no
// LLVM source package yet.
export default thorn.build({
  name: "zig-bin",
  version,
  source: {
    url: `https://ziglang.org/download/${version}/zig-x86_64-linux-${version}.tar.xz`,
  },
  script: `
    mkdir -p "$out/bin"
    cp zig "$out/bin/"
    chmod +x "$out/bin/zig"
    cp -R lib doc LICENSE "$out/"
  `,
})
