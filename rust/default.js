const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`rust builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const bootstrap = thorn.import("rust-bootstrap@{major}.{minor-1}")
const gxx = thorn.import("gxx-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const make = thorn.import("make")
const python = thorn.import("python")
const cmake = thorn.import("cmake")
const ninja = thorn.import("ninja")
const zlib = thorn.import("zlib")
const perl = thorn.import("perl")
const libc = thorn.import("libc", { platform: "linux-amd64" })
const cxxruntime = thorn.import("cxxruntime", { platform: "linux-amd64" })
const version = thorn.version
const triple = mac ? "aarch64-apple-darwin" : "x86_64-unknown-linux-gnu"
const llvmTargets = mac ? "AArch64" : "X86"

// The rustc-*-src tarball vendors all crates, so x.py install runs offline with
// rust-bootstrap as stage0. Old source versions still work with the stage0
// version check skipped. Cargo statically links its native deps from the
// vendored sources (openssl, curl, libgit2) so the toolchain needs no system
// openssl or libgit2. On macOS Thorn's runtime provides Apple's C/C++ toolchain.
export default thorn.build({
  name: "rust",
  version,
  source: {
    url: `https://static.rust-lang.org/dist/rustc-${version}-src.tar.xz`,
    checksums: `https://static.rust-lang.org/dist/rustc-${version}-src.tar.xz.sha256`,
  },
  requires: mac ? [] : [libc, cxxruntime, zlib],
  tools: mac ? [make, python, cmake, ninja, zlib, perl] : [gxx, coreutils, make, python, cmake, ninja, zlib, perl],
  env: { bootstrap: bootstrap.path() },
  script: `
    cat > bootstrap.toml <<EOF
[build]
build = "${triple}"
host = ["${triple}"]
target = ["${triple}"]
rustc = "$bootstrap/bin/rustc"
cargo = "$bootstrap/bin/cargo"
rustdoc = "$bootstrap/bin/rustdoc"
docs = false
extended = true
tools = ["cargo", "rustdoc"]
vendor = true
locked-deps = true
cargo-native-static = true
jobs = 4
[install]
prefix = "$out"
sysconfdir = "etc"
[llvm]
download-ci-llvm = false
ninja = true
targets = "${llvmTargets}"
[gcc]
download-ci-gcc = false
[rust]
channel = "stable"
download-rustc = false
llvm-bitcode-linker = false
llvm-tools = false
lto = "off"
deny-warnings = false
EOF
    export CARGO_NET_OFFLINE=true
    ./x.py install --skip-stage0-validation
    mkdir -p "$out/share/licenses/rust"
    cp LICENSE-APACHE LICENSE-MIT COPYRIGHT "$out/share/licenses/rust/"
    cp -R LICENSES "$out/share/licenses/rust/"
  `,
})
