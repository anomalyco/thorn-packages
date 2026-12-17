// Blocker: upstream atuin keeps shell integration assets in a top-level vendor/ directory
// (and path-dependency sources on some refs). Thorn's cargo vendoring currently rejects any
// existing vendor directory, so this source recipe needs the engine to vendor into a separate
// directory or merge with an existing upstream vendor/ before it can build.
// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`atuin builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "atuin",
  version,
  source: {
    url: `https://codeload.github.com/atuinsh/atuin/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin atuin
    mkdir -p "$out/bin" "$out/share/licenses/atuin"
    cp target/release/atuin "$out/bin/atuin"
    chmod 755 "$out/bin/atuin"
    cp LICENSE "$out/share/licenses/atuin/"
  `,
})
