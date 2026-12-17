const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`biome builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version
const [major] = version.split(".").map(Number)
const tag = major >= 2 ? `@biomejs/biome@${version}` : `cli/v${version}`
const source = { url: `https://codeload.github.com/biomejs/biome/tar.gz/refs/tags/${tag}` }

// Fetch dependencies: the only step with network access. Cargo vendor prints
// the [source] replacement config for both crates.io and git dependencies; the
// vendor directory is replaced with a placeholder that the build fills in.
const deps = thorn.build({
  name: "biome-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `
    cargo vendor --locked "$out/vendor" > "$out/config.raw"
    sed "s|$out/vendor|@VENDOR@|g" "$out/config.raw" > "$out/config.toml"
    rm "$out/config.raw"
  `,
})

// Compile offline from the fetched dependencies.
export default thorn.build({
  name: "biome",
  version,
  source,
  tools: mac ? [rust, make] : [rust, gcc, make, coreutils],
  env: { BIOME_VERSION: version, DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    sed "s|@VENDOR@|$DEPS/vendor|g" "$DEPS/config.toml" > .cargo/config.toml
    cargo build --frozen --release -j4 -p biome_cli --bin biome
    mkdir -p "$out/bin" "$out/share/licenses/biome"
    cp target/release/biome "$out/bin/biome"
    chmod 755 "$out/bin/biome"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/biome/"
  `,
})
