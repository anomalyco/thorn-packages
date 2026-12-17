if (thorn.platform !== "linux-amd64") throw new Error(`uv builds from source only on linux-amd64; use uv-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const version = thorn.version

export default thorn.build({
  name: "uv",
  version,
  source: {
    url: `https://codeload.github.com/astral-sh/uv/tar.gz/refs/tags/${version}`,
  },
  tools: [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 -p uv --bin uv --bin uvx
    mkdir -p "$out/bin"
    install -Dm755 target/release/uv "$out/bin/uv"
    install -Dm755 target/release/uvx "$out/bin/uvx"
    mkdir -p "$out/share/licenses/uv"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/uv/"
  `,
})
