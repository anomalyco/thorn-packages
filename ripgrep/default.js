const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const checksums = thorn.import("./checksums.js")

const version = thorn.version
if (!checksums[version]) throw new Error(`no pinned checksum for ripgrep ${version}`)

// OpenCode's recipe uses the Apple Silicon release; source builds need the Linux toolchain.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ripgrep is not available for ${thorn.platform}`)

export default mac ? thorn.build({
  name: "ripgrep",
  version,
  source: {
    url: `https://github.com/BurntSushi/ripgrep/releases/download/${version}/ripgrep-${version}-aarch64-apple-darwin.tar.gz`,
    sha256: checksums[version].mac,
  },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/ripgrep"
    cp rg "$out/bin/rg"
    chmod 755 "$out/bin/rg"
    cp COPYING LICENSE-MIT UNLICENSE "$out/share/licenses/ripgrep/"
  `,
}) : thorn.build({
  name: "ripgrep",
  version,
  source: {
    url: `https://static.crates.io/crates/ripgrep/ripgrep-${version}.crate`,
    sha256: checksums[version].crate,
  },
  tools: [gcc, rust, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release --bin rg
    install -Dm755 target/release/rg "$out/bin/rg"
    install -Dm644 -t "$out/share/licenses/ripgrep" COPYING LICENSE-MIT UNLICENSE
  `,
})
