const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

const version = thorn.version

export default thorn.build({
  name: "ripgrep",
  version,
  source: `https://codeload.github.com/BurntSushi/ripgrep/tar.gz/refs/tags/${version}`,
  tools: [gcc, rust, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release --bin rg
    install -Dm755 target/release/rg "$out/bin/rg"
  `,
})
