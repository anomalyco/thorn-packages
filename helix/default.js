// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
// Helix runtime data is installed beside hx; tree-sitter grammars are omitted on Linux
// too because several grammar scanners need libstdc++ headers unavailable in Thorn's toolchain.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`helix builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "helix",
  version,
  source: {
    url: `https://codeload.github.com/helix-editor/helix/tar.gz/refs/tags/${version}`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    # Helix's tree-sitter grammars include C++ scanners needing libstdc++ headers
    # that Thorn's Linux toolchain does not provide, so only the editor core and
    # runtime data are built here; compiled grammars are omitted.
    export HELIX_DISABLE_AUTO_GRAMMAR_BUILD=1
    cargo build --frozen --release -j6 --bin hx
    mkdir -p "$out/bin/runtime" "$out/share/licenses/helix"
    cp target/release/hx "$out/bin/hx"
    cp -R runtime/queries runtime/themes runtime/tutor "$out/bin/runtime/"
    chmod 755 "$out/bin/hx"
    cp LICENSE "$out/share/licenses/helix/"
  `,
})
