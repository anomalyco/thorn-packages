const binary = thorn.import("tealdeer-bin")
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

export default thorn.platform === "darwin-arm64" ? binary : thorn.build({
  name: "tealdeer",
  version: "1.9.1",
  source: {
    url: "https://codeload.github.com/tealdeer-rs/tealdeer/tar.gz/refs/tags/v1.9.1",
    sha256: "78e7dbfcc2c8975c143a9746b073a3af875cdee72819bc383fbd411bae2c553c",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin tldr
    install -Dm755 target/release/tldr "$out/bin/tldr"
  `,
})
