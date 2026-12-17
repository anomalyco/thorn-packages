const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ripgrep builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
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
  tools: mac ? [rust] : [gcc, rust, coreutils],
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
