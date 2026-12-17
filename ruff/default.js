// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain and make are available:
// the macOS build sandbox has no C compiler or linker, and jemalloc's build script
// invokes make, so the source build runs on linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ruff builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const make = thorn.import("make", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "ruff",
  version,
  source: {
    url: `https://codeload.github.com/astral-sh/ruff/tar.gz/refs/tags/${version}`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 -p ruff --bin ruff
    mkdir -p "$out/bin" "$out/share/licenses/ruff"
    cp target/release/ruff "$out/bin/ruff"
    chmod 755 "$out/bin/ruff"
    cp LICENSE "$out/share/licenses/ruff/"
  `,
})
