const binary = thorn.import("bat-bin")
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

export default thorn.platform === "darwin-arm64" ? binary : thorn.build({
  name: "bat",
  version: "0.27.0",
  source: {
    url: "https://codeload.github.com/sharkdp/bat/tar.gz/refs/tags/v0.27.0",
    sha256: "e7da57c30a7bf3c731bbc95d0be29ef14bab9e26ef8f0871df8ccaee241678dc",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin bat
    install -Dm755 target/release/bat "$out/bin/bat"
  `,
})
