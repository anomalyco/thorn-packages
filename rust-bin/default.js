const mac = thorn.platform === "darwin-arm64"
const version = thorn.version
const triple = mac ? "aarch64-apple-darwin" : "x86_64-unknown-linux-gnu"
const std = `rust-std-${triple}`

// Minimal prebuilt Rust stage0 (rustc, cargo, host std) used only to bootstrap
// the source build of rust and break its self-hosting cycle.
const archive = `https://static.rust-lang.org/dist/rust-${version}-${triple}.tar.xz`

export default thorn.build({
  name: "rust-bin",
  version,
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime"), thorn.import("zlib")],
  source: { url: archive, checksums: `${archive}.sha256` },
  tools: mac ? [] : [thorn.import("coreutils")],
  script: `
    mkdir -p "$out"
    for component in cargo rustc ${std}; do
      cp -a "$component/." "$out/"
    done
    mkdir -p "$out/share/licenses/rust-bin"
    cp LICENSE-APACHE LICENSE-MIT COPYRIGHT "$out/share/licenses/rust-bin/"
    if [ -d LICENSES ]; then cp -R LICENSES "$out/share/licenses/rust-bin/"; fi
  `,
})
