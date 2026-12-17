// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain and make are available:
// the macOS build sandbox has no C compiler or linker, and jemalloc's build script
// invokes make, so the source build runs on linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`uv builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const make = thorn.import("make", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "uv",
  version,
  source: {
    url: `https://codeload.github.com/astral-sh/uv/tar.gz/refs/tags/${version}`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 -p uv --bin uv --bin uvx
    mkdir -p "$out/bin" "$out/share/licenses/uv"
    cp target/release/uv "$out/bin/uv"
    cp target/release/uvx "$out/bin/uvx"
    chmod 755 "$out/bin/uv" "$out/bin/uvx"
    cp LICENSE-APACHE "$out/share/licenses/uv/"
    cp LICENSE-MIT "$out/share/licenses/uv/"
  `,
})
