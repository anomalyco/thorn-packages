if (thorn.platform !== "linux-amd64") throw new Error(`tealdeer builds from source only on linux-amd64; use tealdeer-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "tealdeer",
  version,
  source: {
    url: `https://codeload.github.com/tealdeer-rs/tealdeer/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin tldr
    install -Dm755 target/release/tldr "$out/bin/tldr"
    mkdir -p "$out/share/licenses/tealdeer"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/tealdeer/"
  `,
})
