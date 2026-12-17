const libc = thorn.import("libc")
const cxxruntime = thorn.import("cxxruntime")
const zlib = thorn.import("zlib")
if (thorn.platform !== "linux-amd64") throw new Error(`rust-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)

// Minimal prebuilt Rust stage0 (rustc, cargo, host std) used only to bootstrap
// the source build of rust and break its self-hosting cycle.
export default thorn.unpack({
  name: "rust-bootstrap",
  version: "1.100.1",
  requires: [libc, cxxruntime, zlib],
  archives: [
    { url: "https://static.rust-lang.org/dist/2026-11-27/cargo-1.100.1-x86_64-unknown-linux-gnu.tar.xz", sha256: "f0a81f7ea2e3238e85fadb3b9f5bc03111ed368697a04dd350567f6ed836d638", prefix: "cargo-1.100.1-x86_64-unknown-linux-gnu/cargo" },
    { url: "https://static.rust-lang.org/dist/2026-11-27/rustc-1.100.1-x86_64-unknown-linux-gnu.tar.xz", sha256: "e8e8f0a79da23a7526aea34f2da59e96ea8f51e4ef5e5a3831f71f41e63a495e", prefix: "rustc-1.100.1-x86_64-unknown-linux-gnu/rustc" },
    { url: "https://static.rust-lang.org/dist/2026-11-27/rust-std-1.100.1-x86_64-unknown-linux-gnu.tar.xz", sha256: "27c6ff8ce7d6a968dc98c74e0c214a92a1e7b61d7c2b027189040bc649a4bdc1", prefix: "rust-std-1.100.1-x86_64-unknown-linux-gnu/rust-std-x86_64-unknown-linux-gnu" },
  ],
})
