const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`biome builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version

// Biome 2.6.9 and newer depend on react_compiler crates from a git repository.
// Thorn's cargo vendor only vendors crates.io sources, so those versions fail
// before the build; this is a concrete blocker until git dependencies can be vendored.
const [major, minor, patch] = version.split(".").map(Number)
if (major > 2 || (major === 2 && (minor > 6 || (minor === 6 && patch >= 9)))) {
  throw new Error(`biome ${version} needs git Cargo dependencies that Thorn cannot vendor yet`)
}
const tag = major >= 2 ? `@biomejs/biome@${version}` : `cli/v${version}`

export default thorn.build({
  name: "biome",
  version,
  source: {
    url: `https://codeload.github.com/biomejs/biome/tar.gz/refs/tags/${tag}`,
  },
  tools: mac ? [rust, make] : [rust, gcc, make, coreutils],
  env: { BIOME_VERSION: version },
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 -p biome_cli --bin biome
    mkdir -p "$out/bin" "$out/share/licenses/biome"
    cp target/release/biome "$out/bin/biome"
    chmod 755 "$out/bin/biome"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/biome/"
  `,
})
