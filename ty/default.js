// Blocker: upstream ty's release source.tar.gz has no single top-level directory, which
// Thorn's stripped unpack rejects, and the GitHub tag tarball omits the ruff submodule that
// holds the Cargo workspace. The recipe uses the release source asset with its published
// sha256.sum and sets TY_VERSION to the requested thorn.version once unpack supports it.
if (thorn.platform !== "linux-amd64") throw new Error(`ty builds from source only on linux-amd64; use ty-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const version = thorn.version

export default thorn.build({
  name: "ty",
  version,
  source: {
    url: `https://github.com/astral-sh/ty/releases/download/${version}/source.tar.gz`,
    checksums: `https://github.com/astral-sh/ty/releases/download/${version}/sha256.sum`,
  },
  tools: [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    sed -i 's/fn main() {/fn main() { println!("cargo::rustc-env=TY_VERSION=${version}");/' crates/ty/build.rs
    cargo build --frozen --release -j6 -p ty --bin ty
    install -Dm755 target/release/ty "$out/bin/ty"
    mkdir -p "$out/share/licenses/ty"
    cp LICENSE "$out/share/licenses/ty/"
  `,
})
