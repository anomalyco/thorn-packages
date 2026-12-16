const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "eza",
  version: "0.23.5",
  source: {
    url: "https://codeload.github.com/eza-community/eza/tar.gz/refs/tags/v0.23.5",
    sha256: "bbf179f2611c904014431740b559e8055276c12fcf978a7e31c271663548337f",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin eza
    install -Dm755 target/release/eza "$out/bin/eza"
    mkdir -p "$out/share/licenses/eza"
    cp LICENSE.txt "$out/share/licenses/eza/"
  `,
})
