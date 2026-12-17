const libc = thorn.import("libc")
const cxxruntime = thorn.import("cxxruntime")
const zlib = thorn.import("zlib")
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const version = thorn.version
if (thorn.platform !== "linux-amd64") throw new Error(`rust-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)

// Minimal prebuilt Rust stage0 (rustc, cargo, host std) used only to bootstrap
// the source build of rust and break its self-hosting cycle.
const archive = `https://static.rust-lang.org/dist/rust-${version}-x86_64-unknown-linux-gnu.tar.xz`

export default thorn.build({
  name: "rust-bootstrap",
  version,
  requires: [libc, cxxruntime, zlib],
  source: { url: archive, checksums: `${archive}.sha256` },
  tools: [coreutils],
  script: `
    mkdir -p "$out"
    for component in cargo rustc rust-std-x86_64-unknown-linux-gnu; do
      cp -a "$component/." "$out/"
    done
    mkdir -p "$out/share/licenses/rust-bootstrap"
    cp LICENSE-APACHE LICENSE-MIT COPYRIGHT "$out/share/licenses/rust-bootstrap/"
    if [ -d LICENSES ]; then cp -R LICENSES "$out/share/licenses/rust-bootstrap/"; fi
  `,
})
