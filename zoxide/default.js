if (thorn.platform !== "linux-amd64") throw new Error(`zoxide builds from source only on linux-amd64; use zoxide-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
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
    mkdir -p "$out/share/licenses/zoxide"
    cp LICENSE "$out/share/licenses/zoxide/"
  `,
})
