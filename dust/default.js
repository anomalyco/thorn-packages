if (thorn.platform !== "linux-amd64") throw new Error(`dust builds from source only on linux-amd64; use dust-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

const version = thorn.version

export default thorn.build({
  name: "dust",
  version,
  source: {
    url: `https://codeload.github.com/bootandy/dust/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin dust
    install -Dm755 target/release/dust "$out/bin/dust"
    mkdir -p "$out/share/licenses/dust"
    cp LICENSE "$out/share/licenses/dust/"
  `,
})
