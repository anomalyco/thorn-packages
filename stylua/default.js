const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`stylua builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version
const source = { url: `https://codeload.github.com/JohnnyMorganz/StyLua/tar.gz/refs/tags/v${version}` }

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "stylua-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `cargo vendor --locked "$out/vendor" > /dev/null`,
})

export default thorn.build({
  name: "stylua",
  version,
  source,
  tools: mac ? [rust] : [rust, gcc, coreutils],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    printf '\\n[source.crates-io]\\nreplace-with = "vendored"\\n[source.vendored]\\ndirectory = "%s"\\n' "$DEPS/vendor" >> .cargo/config.toml
    cargo build --release --locked --offline -j4 --bin stylua
    mkdir -p "$out/bin" "$out/share/licenses/stylua"
    cp target/release/stylua "$out/bin/stylua"
    chmod 755 "$out/bin/stylua"
    cp LICENSE.md "$out/share/licenses/stylua/"
  `,
})
