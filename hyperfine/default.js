const binary = thorn.import("hyperfine-bin")
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

export default thorn.platform === "darwin-arm64" ? binary : thorn.build({
  name: "hyperfine",
  version: "2.0.0",
  source: {
    url: "https://codeload.github.com/sharkdp/hyperfine/tar.gz/refs/tags/v2.0.0",
    sha256: "f4b71df3c78e4cf752ca6fb6ebc4b025f7ea6a5ca5c48fea75f8a1fdb4c7d721",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin hyperfine
    install -Dm755 target/release/hyperfine "$out/bin/hyperfine"
  `,
})
