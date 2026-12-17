// Linux-only seed: Debian x86-64 Linux compiler runtime bootstrap; darwin-arm64 uses the system runtime.
// Static system bootstrap: minimal Debian 12 compiler runtime libraries
// (libstdc++, libgcc_s and libatomic) needed to run binaries produced by the
// prebuilt C++ toolchain seeds. Pinned because it is a system seed, not built
// from source. Kept minimal: only the shared runtime libraries compiler seeds
// and C++ programs link against.
if (thorn.platform !== "linux-amd64") throw new Error(`cxxruntime: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "cxxruntime",
  version: "12.2.0",
  sysroot: true,
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libstdc++6_12.2.0-14+deb12u1_amd64.deb", sha256: "5cd3171216d4ab0fc911cfe9c35509bf2dd8f47761c43b7f6a4296701551a24d", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libatomic1_12.2.0-14+deb12u1_amd64.deb", sha256: "fbd4e154a6b444229ea002cc209df099209c0adc09102e5fd21239a3d2b55e2d", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libgcc-s1_12.2.0-14+deb12u1_amd64.deb", sha256: "3016e62cb4b7cd8038822870601f5ed131befe942774d0f745622cc77d8a88f7", prefix: "deb" },
  ],
})
