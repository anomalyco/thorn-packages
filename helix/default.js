if (thorn.platform !== "linux-amd64") throw new Error(`helix builds from source only on linux-amd64; use helix-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "helix",
  version,
  source: {
    url: `https://codeload.github.com/helix-editor/helix/tar.gz/refs/tags/${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    # Helix's tree-sitter grammars include C++ scanners needing libstdc++ headers
    # that Thorn's toolchain does not provide yet, so only the editor core and
    # runtime data are built here; use helix-bin for precompiled grammars.
    export HELIX_DISABLE_AUTO_GRAMMAR_BUILD=1
    cargo build --frozen --release -j6 --bin hx
    install -Dm755 target/release/hx "$out/bin/hx"
    mkdir -p "$out/bin/runtime"
    cp -R runtime/queries runtime/themes runtime/tutor "$out/bin/runtime/"
    mkdir -p "$out/share/licenses/helix"
    cp LICENSE "$out/share/licenses/helix/"
  `,
})
