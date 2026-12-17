// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`fd builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const make = thorn.import("make", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

const version = thorn.version

export default thorn.build({
  name: "fd",
  version,
  source: {
    url: `https://codeload.github.com/sharkdp/fd/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin fd
    mkdir -p "$out/bin" "$out/share/licenses/fd"
    cp target/release/fd "$out/bin/fd"
    chmod 755 "$out/bin/fd"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/fd/"
  `,
})
