const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "tokei",
  version: "12.1.2",
  source: {
    url: "https://codeload.github.com/XAMPPRocky/tokei/tar.gz/refs/tags/v12.1.2",
    sha256: "81ef14ab8eaa70a68249a299f26f26eba22f342fb8e22fca463b08080f436e50",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin tokei
    install -Dm755 target/release/tokei "$out/bin/tokei"
    mkdir -p "$out/share/licenses/tokei"
    cp LICENCE-APACHE LICENCE-MIT "$out/share/licenses/tokei/"
  `,
})
