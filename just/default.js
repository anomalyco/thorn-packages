// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`just builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version
const source = { url: `https://codeload.github.com/casey/just/tar.gz/refs/tags/${version}` }

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "just-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `cargo vendor --locked "$out/vendor" > /dev/null`,
})

export default thorn.build({
  name: "just",
  version,
  source,
  tools: mac ? [rust] : [rust, gcc, coreutils],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    printf '\\n[source.crates-io]\\nreplace-with = "vendored"\\n[source.vendored]\\ndirectory = "%s"\\n' "$DEPS/vendor" >> .cargo/config.toml
    cargo build --release --locked --offline -j6 --bin just
    mkdir -p "$out/bin" "$out/share/licenses/just"
    cp target/release/just "$out/bin/just"
    chmod 755 "$out/bin/just"
    cp LICENSE "$out/share/licenses/just/"
  `,
})
