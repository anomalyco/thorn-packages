// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain and make are available:
// the macOS build sandbox has no C compiler or linker, and jemalloc's build script
// invokes make, so the source build runs on linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
const rust = thorn.import("rust")
const version = thorn.version
const source = { url: `https://codeload.github.com/astral-sh/ruff/tar.gz/refs/tags/${version}` }

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "ruff-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `cargo vendor --locked "$out/vendor" > /dev/null`,
})

export default thorn.build({
  name: "ruff",
  version,
  source,
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: mac ? [rust] : [rust, thorn.import("gcc"), thorn.import("coreutils"), thorn.import("make")],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    printf '\\n[source.crates-io]\\nreplace-with = "vendored"\\n[source.vendored]\\ndirectory = "%s"\\n' "$DEPS/vendor" >> .cargo/config.toml
    cargo build --release --locked --offline -p ruff --bin ruff
    mkdir -p "$out/bin" "$out/share/licenses/ruff"
    cp target/release/ruff "$out/bin/ruff"
    chmod 755 "$out/bin/ruff"
    cp LICENSE "$out/share/licenses/ruff/"
  `,
})
