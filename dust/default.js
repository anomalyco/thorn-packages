const binary = thorn.import("dust-bin")
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

export default thorn.platform === "darwin-arm64" ? binary : thorn.build({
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
  `,
})
