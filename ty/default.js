// Blocker: upstream ty's release source.tar.gz has no single top-level directory, which
// Thorn's stripped unpack rejects, and the GitHub tag tarball omits the ruff submodule that
// holds the Cargo workspace. The recipe uses the release source asset with its published
// sha256.sum and sets TY_VERSION to the requested thorn.version once unpack supports it.
// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain and make are available:
// the macOS build sandbox has no C compiler or linker, and jemalloc's build script
// invokes make, so the source build runs on linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ty builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const make = thorn.import("make", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "ty",
  version,
  source: {
    url: `https://github.com/astral-sh/ty/releases/download/${version}/source.tar.gz`,
    checksums: `https://github.com/astral-sh/ty/releases/download/${version}/sha256.sum`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    sed -i.bak 's/fn main() {/fn main() { println!("cargo::rustc-env=TY_VERSION=${version}");/' crates/ty/build.rs
    rm crates/ty/build.rs.bak
    cargo build --frozen --release -j6 -p ty --bin ty
    mkdir -p "$out/bin" "$out/share/licenses/ty"
    cp target/release/ty "$out/bin/ty"
    chmod 755 "$out/bin/ty"
    cp LICENSE "$out/share/licenses/ty/"
  `,
})
