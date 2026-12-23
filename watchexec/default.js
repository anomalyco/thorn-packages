const mac = thorn.platform === "darwin-arm64"
const rust = thorn.import("rust")
const version = thorn.version
const source = { url: `https://codeload.github.com/watchexec/watchexec/tar.gz/refs/tags/v${version}` }

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "watchexec-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `cargo vendor --locked "$out/vendor" > /dev/null`,
})

export default thorn.build({
  name: "watchexec",
  version,
  source,
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: mac ? [rust] : [rust, thorn.import("gcc"), thorn.import("coreutils")],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    printf '\n[source.crates-io]\nreplace-with = "vendored"\n[source.vendored]\ndirectory = "%s"\n' "$DEPS/vendor" >> .cargo/config.toml
    cargo build --release --locked --offline --bin watchexec
    mkdir -p "$out/bin" "$out/share/licenses/watchexec"
    cp target/release/watchexec "$out/bin/watchexec"
    chmod 755 "$out/bin/watchexec"
    cp LICENSE "$out/share/licenses/watchexec/"
  `,
})
