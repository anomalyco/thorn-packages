if (thorn.platform !== "linux-amd64") throw new Error(`zellij builds from source only on linux-amd64, not ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const make = thorn.import("make")
const perl = thorn.import("perl")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "zellij",
  version,
  source: {
    url: `https://codeload.github.com/zellij-org/zellij/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, make, perl, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 --bin zellij
    install -Dm755 target/release/zellij "$out/bin/zellij"
    install -Dm644 LICENSE.md "$out/share/licenses/zellij/LICENSE.md"
  `,
})
