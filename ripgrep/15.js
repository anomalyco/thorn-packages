const version = !thorn.version || thorn.version === "15" ? "15.2.0" : thorn.version

export default thorn.build({
  name: "ripgrep",
  version,
  source: `https://codeload.github.com/BurntSushi/ripgrep/tar.gz/refs/tags/${version}`,
  tools: ["rust", "cc"],
  vendor: "cargo",
  script: `
    cargo build --frozen --release --bin rg
    install -Dm755 target/release/rg "$out/bin/rg"
  `,
})
