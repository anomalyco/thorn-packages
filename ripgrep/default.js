const mac = thorn.platform === "darwin-arm64"
const rust = thorn.import("rust")
const version = thorn.version
const source = { url: `https://github.com/BurntSushi/ripgrep/archive/refs/tags/${version}.tar.gz` }

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "ripgrep-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `cargo vendor --locked "$out/vendor" > /dev/null`,
})

export default thorn.build({
  name: "ripgrep",
  version,
  source,
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: mac ? [rust] : [thorn.import("gcc"), rust, thorn.import("coreutils")],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    printf '\\n[source.crates-io]\\nreplace-with = "vendored"\\n[source.vendored]\\ndirectory = "%s"\\n' "$DEPS/vendor" >> .cargo/config.toml
    cargo build --release --locked --offline --bin rg
    mkdir -p "$out/bin" "$out/share/licenses/ripgrep"
    cp target/release/rg "$out/bin/rg"
    chmod 755 "$out/bin/rg"
    cp COPYING LICENSE-MIT UNLICENSE "$out/share/licenses/ripgrep/"
  `,
})
