if (thorn.platform !== "linux-amd64") throw new Error(`dust builds from source only on linux-amd64; use dust-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "dust",
  version: "1.2.8",
  source: {
    url: "https://codeload.github.com/bootandy/dust/tar.gz/refs/tags/v1.2.8",
    sha256: "2df7ea0258025b2061e1a1819ee7fc48b69fbf8c084c5f0e51a457f37695453e",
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
