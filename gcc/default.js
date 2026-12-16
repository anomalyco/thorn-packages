const bootstrap = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const gmp = thorn.import("gmp")
const zstd = thorn.import("zstd")
const cxxruntime = thorn.import("cxxruntime")
const libc = thorn.import("libc")
const zlib = thorn.import("zlib")

// The bootstrap compiler minus its prebuilt support libraries, which come from source instead.
export default thorn.build({
  name: "gcc",
  version: "12.2.0",
  sysroot: true,
  requires: [gmp, zstd, libc, zlib, cxxruntime],
  tools: [coreutils],
  env: { bootstrap: bootstrap.path() },
  script: `
    cp -a "$bootstrap/." "$out/"
    chmod -R u+w "$out"
    rm "$out/lib/x86_64-linux-gnu/"lib{gmp.so.10,z.so.1,zstd.so.1}*
  `,
})
