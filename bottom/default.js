const binary = thorn.import("bottom-bin")
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

export default thorn.platform === "darwin-arm64" ? binary : thorn.build({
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
  `,
})
