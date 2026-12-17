// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`tealdeer builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "tealdeer",
  version,
  source: {
    url: `https://codeload.github.com/tealdeer-rs/tealdeer/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin tldr
    mkdir -p "$out/bin" "$out/share/licenses/tealdeer"
    cp target/release/tldr "$out/bin/tldr"
    chmod 755 "$out/bin/tldr"
    cp LICENSE-APACHE "$out/share/licenses/tealdeer/"
    cp LICENSE-MIT "$out/share/licenses/tealdeer/"
  `,
})
