if (thorn.platform !== "linux-amd64") throw new Error(`hyperfine builds from source only on linux-amd64; use hyperfine-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

const version = thorn.version

export default thorn.build({
  name: "hyperfine",
  version,
  source: {
    url: `https://codeload.github.com/sharkdp/hyperfine/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin hyperfine
    install -Dm755 target/release/hyperfine "$out/bin/hyperfine"
    mkdir -p "$out/share/licenses/hyperfine"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/hyperfine/"
  `,
})
