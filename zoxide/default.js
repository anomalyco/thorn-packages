if (thorn.platform !== "linux-amd64") throw new Error(`zoxide builds from source only on linux-amd64; use zoxide-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "zoxide",
  version,
  source: {
    url: `https://codeload.github.com/ajeetdsouza/zoxide/tar.gz/refs/tags/v${version}`,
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
