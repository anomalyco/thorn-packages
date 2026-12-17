if (thorn.platform !== "linux-amd64") throw new Error(`stylua builds from source only on linux-amd64; use stylua-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "stylua",
  version,
  source: {
    url: `https://codeload.github.com/JohnnyMorganz/StyLua/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 --bin stylua
    install -Dm755 target/release/stylua "$out/bin/stylua"
    install -Dm644 LICENSE.md "$out/share/licenses/stylua/LICENSE.md"
  `,
})
