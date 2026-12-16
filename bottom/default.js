if (thorn.platform !== "linux-amd64") throw new Error(`bottom builds from source only on linux-amd64; use bottom-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "bottom",
  version: "0.15.0",
  source: {
    url: "https://codeload.github.com/ClementTsang/bottom/tar.gz/refs/tags/0.15.0",
    sha256: "9b38fd551ef9e67bb8dc09a658e7c9594913fc5c43154f264d5b776416ad1c4d",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin btm
    install -Dm755 target/release/btm "$out/bin/btm"
    mkdir -p "$out/share/licenses/bottom"
    cp LICENSE "$out/share/licenses/bottom/"
  `,
})
