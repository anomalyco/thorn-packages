// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`atuin builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const make = thorn.import("make")
const perl = thorn.import("perl", { platform: "linux-amd64" })
const version = thorn.version
const source = { url: `https://codeload.github.com/atuinsh/atuin/tar.gz/refs/tags/v${version}` }

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "atuin-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `cargo vendor --locked "$out/vendor" > /dev/null`,
})

export default thorn.build({
  name: "atuin",
  version,
  source,
  tools: mac ? [rust] : [rust, gcc, coreutils, make, perl],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    printf '\n[source.crates-io]\nreplace-with = "vendored"\n[source.vendored]\ndirectory = "%s"\n' "$DEPS/vendor" >> .cargo/config.toml
    # Build portable binaries with OpenSSL vendored; openssl-src needs perl and make on Linux.
    cargo build --release --locked --offline -j6 -p atuin --bin atuin --features vendored-tls
    mkdir -p "$out/bin" "$out/share/licenses/atuin"
    cp target/release/atuin "$out/bin/atuin"
    chmod 755 "$out/bin/atuin"
    cp LICENSE "$out/share/licenses/atuin/"
  `,
})
