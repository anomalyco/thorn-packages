const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const version = thorn.version

if (thorn.platform !== "linux-amd64") throw new Error(`ripgrep builds from source on linux-amd64 only; use ripgrep-bin on ${thorn.platform}`)

export default thorn.build({
  name: "ripgrep",
  version,
  source: {
    url: `https://github.com/BurntSushi/ripgrep/archive/refs/tags/${version}.tar.gz`,
  },
  tools: [gcc, rust, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release --bin rg
    install -Dm755 target/release/rg "$out/bin/rg"
    install -Dm644 -t "$out/share/licenses/ripgrep" COPYING LICENSE-MIT UNLICENSE
  `,
})
