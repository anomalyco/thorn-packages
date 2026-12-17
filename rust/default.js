const bootstrap = thorn.import("rust-bootstrap", { platform: "linux-amd64" })
const gxx = thorn.import("gxx-bootstrap", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const make = thorn.import("make", { platform: "linux-amd64" })
const python = thorn.import("python", { platform: "linux-amd64" })
const cmake = thorn.import("cmake", { platform: "linux-amd64" })
const ninja = thorn.import("ninja", { platform: "linux-amd64" })
const zlib = thorn.import("zlib", { platform: "linux-amd64" })
const perl = thorn.import("perl", { platform: "linux-amd64" })
const libc = thorn.import("libc", { platform: "linux-amd64" })
const cxxruntime = thorn.import("cxxruntime", { platform: "linux-amd64" })
const version = thorn.version

if (thorn.platform !== "linux-amd64") throw new Error(`rust builds from source on linux-amd64 only, not ${thorn.platform}`)

// The rustc-*-src tarball vendors all crates, so x.py install runs offline with
// rust-bootstrap as stage0. Old source versions still work with the stage0
// version check skipped. Cargo statically links its native deps from the
// vendored sources (openssl, curl, libgit2) so the toolchain needs no system
// openssl or libgit2.
export default thorn.build({
  name: "rust",
  version,
  source: {
    url: `https://static.rust-lang.org/dist/rustc-${version}-src.tar.xz`,
    checksums: `https://static.rust-lang.org/dist/rustc-${version}-src.tar.xz.sha256`,
  },
  requires: [libc, cxxruntime, zlib],
  tools: [gxx, coreutils, make, python, cmake, ninja, zlib, perl],
  env: { bootstrap: bootstrap.path() },
  script: `
    cat > bootstrap.toml <<EOF
[build]
build = "x86_64-unknown-linux-gnu"
host = ["x86_64-unknown-linux-gnu"]
target = ["x86_64-unknown-linux-gnu"]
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
targets = "X86"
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
    export BOOTSTRAP_SKIP_TARGET_SANITY=1
    ./x.py install --skip-stage0-validation
    mkdir -p "$out/share/licenses/rust"
    cp LICENSE-APACHE LICENSE-MIT COPYRIGHT "$out/share/licenses/rust/"
    cp -R LICENSES "$out/share/licenses/rust/"
  `,
})
