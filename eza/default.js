if (thorn.platform !== "linux-amd64") throw new Error(`eza builds from source only on linux-amd64; use eza-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

const version = thorn.version

export default thorn.build({
  name: "eza",
  version,
  source: {
    url: `https://codeload.github.com/eza-community/eza/tar.gz/refs/tags/v${version}`,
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
