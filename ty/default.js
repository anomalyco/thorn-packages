// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ty builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const make = thorn.import("make", { platform: "linux-amd64" })
const version = thorn.version
// The release source archive has no single top-level directory and keeps the
// Cargo workspace under ruff/.
const source = {
  url: `https://github.com/astral-sh/ty/releases/download/${version}/source.tar.gz`,
  checksums: `https://github.com/astral-sh/ty/releases/download/${version}/sha256.sum`,
  strip: 0,
}

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "ty-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `
    cd ruff
    cargo vendor --locked "$out/vendor" > /dev/null
  `,
})

export default thorn.build({
  name: "ty",
  version,
  source,
  tools: mac ? [rust] : [rust, gcc, coreutils, make],
  env: { DEPS: deps.path() },
  script: `
    cd ruff
    sed -i.bak 's/fn main() {/fn main() { println!("cargo::rustc-env=TY_VERSION=${version}");/' crates/ty/build.rs
    rm crates/ty/build.rs.bak
    mkdir -p .cargo
    printf '\n[source.crates-io]\nreplace-with = "vendored"\n[source.vendored]\ndirectory = "%s"\n' "$DEPS/vendor" >> .cargo/config.toml
    cargo build --release --locked --offline -j6 -p ty --bin ty
    mkdir -p "$out/bin" "$out/share/licenses/ty"
    cp target/release/ty "$out/bin/ty"
    chmod 755 "$out/bin/ty"
    cp ../LICENSE "$out/share/licenses/ty/"
  `,
})
