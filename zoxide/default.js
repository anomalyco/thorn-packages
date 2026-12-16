const binary = thorn.import("zoxide-bin")
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

export default thorn.platform === "darwin-arm64" ? binary : thorn.build({
  name: "zoxide",
  version: "0.11.0",
  source: {
    url: "https://codeload.github.com/ajeetdsouza/zoxide/tar.gz/refs/tags/v0.11.0",
    sha256: "86f29b85c02341f05d41407357bb061934ad0e9cb4c620cb14be39bf45a36508",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin zoxide
    install -Dm755 target/release/zoxide "$out/bin/zoxide"
  `,
})
