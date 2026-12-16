const binary = thorn.import("fd-bin")
const make = thorn.import("make", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

export default thorn.platform === "darwin-arm64" ? binary : thorn.build({
  name: "fd",
  version: "10.5.2",
  source: {
    url: "https://codeload.github.com/sharkdp/fd/tar.gz/refs/tags/v10.5.2",
    sha256: "8991b6504cac33c00528050622dfe3f2a0db1be1a6faf99f69b46d1a8f737dc5",
  },
  tools: [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin fd
    install -Dm755 target/release/fd "$out/bin/fd"
  `,
})
