const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ripgrep builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "ripgrep",
  version,
  source: {
    url: `https://github.com/BurntSushi/ripgrep/archive/refs/tags/${version}.tar.gz`,
  },
  tools: mac ? [rust] : [gcc, rust, coreutils],
  vendor: "cargo",
  script: mac ? `
    cargo build --frozen --release --bin rg
    mkdir -p "$out/bin" "$out/share/licenses/ripgrep"
    cp target/release/rg "$out/bin/rg"
    chmod 755 "$out/bin/rg"
    cp COPYING LICENSE-MIT UNLICENSE "$out/share/licenses/ripgrep/"
  ` : `
    cargo build --frozen --release --bin rg
    install -Dm755 target/release/rg "$out/bin/rg"
    install -Dm644 -t "$out/share/licenses/ripgrep" COPYING LICENSE-MIT UNLICENSE
  `,
})
