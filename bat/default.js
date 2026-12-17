if (thorn.platform !== "linux-amd64") throw new Error(`bat builds from source only on linux-amd64; use bat-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

const version = thorn.version

export default thorn.build({
  name: "bat",
  version,
  source: {
    url: `https://codeload.github.com/sharkdp/bat/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin bat
    install -Dm755 target/release/bat "$out/bin/bat"
    mkdir -p "$out/share/licenses/bat"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/bat/"
  `,
})
