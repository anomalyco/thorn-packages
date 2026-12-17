if (thorn.platform !== "linux-amd64") throw new Error(`biome builds from source only on linux-amd64; use biome-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

// Biome 2.6.9 and newer depend on react_compiler crates from a git repository.
// Thorn's cargo vendor only vendors crates.io sources, so those versions fail
// before the build; use biome-bin for them until git dependencies can be vendored.
const [major, minor, patch] = version.split(".").map(Number)
if (major > 2 || (major === 2 && (minor > 6 || (minor === 6 && patch >= 9)))) {
  throw new Error(`biome ${version} needs git Cargo dependencies that Thorn cannot vendor; use biome-bin@${version}`)
}
const tag = major >= 2 ? `@biomejs/biome@${version}` : `cli/v${version}`

export default thorn.build({
  name: "biome",
  version,
  source: {
    url: `https://codeload.github.com/biomejs/biome/tar.gz/refs/tags/${tag}`,
  },
  tools: [rust, gcc, make, coreutils],
  env: { BIOME_VERSION: version },
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 -p biome_cli --bin biome
    install -Dm755 target/release/biome "$out/bin/biome"
    mkdir -p "$out/share/licenses/biome"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/biome/"
  `,
})
