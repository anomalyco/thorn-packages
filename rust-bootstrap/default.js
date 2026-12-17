const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`rust-bootstrap: these archives don't run on ${thorn.platform}`)
const libc = thorn.import("libc", { platform: "linux-amd64" })
const cxxruntime = thorn.import("cxxruntime", { platform: "linux-amd64" })
const zlib = thorn.import("zlib", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const version = thorn.version
const triple = mac ? "aarch64-apple-darwin" : "x86_64-unknown-linux-gnu"
const std = `rust-std-${triple}`

// Minimal prebuilt Rust stage0 (rustc, cargo, host std) used only to bootstrap
// the source build of rust and break its self-hosting cycle.
const archive = `https://static.rust-lang.org/dist/rust-${version}-${triple}.tar.xz`

export default thorn.build({
  name: "rust-bootstrap",
  version,
  requires: mac ? [] : [libc, cxxruntime, zlib],
  source: { url: archive, checksums: `${archive}.sha256` },
  tools: mac ? [] : [coreutils],
  script: `
    mkdir -p "$out"
    for component in cargo rustc ${std}; do
      cp -a "$component/." "$out/"
    done
    mkdir -p "$out/share/licenses/rust-bootstrap"
    cp LICENSE-APACHE LICENSE-MIT COPYRIGHT "$out/share/licenses/rust-bootstrap/"
    if [ -d LICENSES ]; then cp -R LICENSES "$out/share/licenses/rust-bootstrap/"; fi
  `,
})
