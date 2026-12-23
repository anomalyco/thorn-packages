const mac = thorn.platform === "darwin-arm64"
const rust = thorn.import("rust")
const make = thorn.import("make")
const version = thorn.version
const source = { url: `https://codeload.github.com/zellij-org/zellij/tar.gz/refs/tags/v${version}` }

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "zellij-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `cargo vendor --locked "$out/vendor" > /dev/null`,
})

export default thorn.build({
  name: "zellij",
  version,
  source,
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: mac ? [rust, make] : [rust, thorn.import("gcc"), make, thorn.import("perl"), thorn.import("coreutils")],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    printf '\n[source.crates-io]\nreplace-with = "vendored"\n[source.vendored]\ndirectory = "%s"\n' "$DEPS/vendor" >> .cargo/config.toml
    cargo build --release --locked --offline --bin zellij
    mkdir -p "$out/bin" "$out/share/licenses/zellij"
    cp target/release/zellij "$out/bin/zellij"
    chmod 755 "$out/bin/zellij"
    cp LICENSE.md "$out/share/licenses/zellij/"
  `,
})
