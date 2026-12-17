const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`zellij builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const make = thorn.import("make")
const perl = thorn.import("perl", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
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
  tools: mac ? [rust, make] : [rust, gcc, make, perl, coreutils],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    printf '\n[source.crates-io]\nreplace-with = "vendored"\n[source.vendored]\ndirectory = "%s"\n' "$DEPS/vendor" >> .cargo/config.toml
    cargo build --release --locked --offline -j4 --bin zellij
    mkdir -p "$out/bin" "$out/share/licenses/zellij"
    cp target/release/zellij "$out/bin/zellij"
    chmod 755 "$out/bin/zellij"
    cp LICENSE.md "$out/share/licenses/zellij/"
  `,
})
