const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "tokei",
  version,
  source: {
    url: `https://codeload.github.com/XAMPPRocky/tokei/tar.gz/refs/tags/v${version}`,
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
