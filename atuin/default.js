// Blocker: upstream atuin keeps shell integration assets in a top-level vendor/ directory
// (and path-dependency sources on some refs). Thorn's cargo vendoring currently rejects any
// existing vendor directory, so this source recipe needs the engine to vendor into a separate
// directory or merge with an existing upstream vendor/ before it can build.
if (thorn.platform !== "linux-amd64") throw new Error(`atuin builds from source only on linux-amd64; use atuin-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "atuin",
  version,
  source: {
    url: `https://codeload.github.com/atuinsh/atuin/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin atuin
    install -Dm755 target/release/atuin "$out/bin/atuin"
    mkdir -p "$out/share/licenses/atuin"
    cp LICENSE "$out/share/licenses/atuin/"
  `,
})
