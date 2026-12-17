// Linux-only seed: Debian x86-64 compiler seed for Linux self-hosting; darwin-arm64 uses Apple's toolchain.
// Minimal Debian 12 seed for compiling LLVM/Clang-family sources: clang, lld,
// the clang resource headers, and runtime libraries only. libstdc++ and crt
// objects come from the source-built gcc.
const gcc = thorn.import("gcc")
const version = thorn.version
const coreutils = thorn.import("coreutils")
const ffi = thorn.import("ffi")
const zlib = thorn.import("zlib")
const zstd = thorn.import("zstd")
const liblzma = thorn.import("liblzma")
const ncurses = thorn.import("ncurses")
if (thorn.platform !== "linux-amd64") throw new Error(`clang-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)

export default thorn.unpack({
  name: "clang-bootstrap",
  version,
  sysroot: true,
  requires: [gcc, coreutils, ffi, zlib, zstd, liblzma, ncurses],
  links: { "bin/clang": "clang-19", "bin/ld.lld": "ld.lld-19" },
  archives: [
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/l/llvm-toolchain-19/clang-19_19.1.7-3~deb12u1_amd64.deb`, sha256: "89ab931a9bbfd567a76df3141af5d5ec67b01d800150e614f2c9bf4671da9b08", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/l/llvm-toolchain-19/libclang-common-19-dev_19.1.7-3~deb12u1_amd64.deb`, sha256: "811c2d398ad772204ec05ffde485cbbc4c210abc5dcf0068ff9ca3e647591ce7", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/l/llvm-toolchain-19/libclang-cpp19_19.1.7-3~deb12u1_amd64.deb`, sha256: "5daa784e1d747db320c16604729ffa805e6bfd72d3ac0b7cb0ee5f1a7ebc8aae", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/l/llvm-toolchain-19/libllvm19_19.1.7-3~deb12u1_amd64.deb`, sha256: "6edf3a8b28495cdba883d9760e0dca1a81983fc497a5f989dc64d0d96d23b4aa", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/l/llvm-toolchain-19/lld-19_19.1.7-3~deb12u1_amd64.deb`, sha256: "416e084363a16a7060eaa6343ed641dfe864b8208c39170ee00a5679e4b486a2", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/z/z3/libz3-4_4.8.12-3.1_amd64.deb`, sha256: "6221ca25ad5abcfbe1965801029d85a88b4775320384b4b716de8fab7a4d2f7a", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/libx/libxml2/libxml2_2.9.14+dfsg-1.3~deb12u6_amd64.deb`, sha256: "4460e39dda10a815881374217cde08474747cfa018358cd8612c14b390eff53b", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/i/icu/libicu72_72.1-3+deb12u1_amd64.deb`, sha256: "f7f6f99c6d7b025914df2447fc93e11d22c44c0c8bdd8b6f36691c9e7ddcef88", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/libe/libedit/libedit2_3.1-20221030-2_amd64.deb`, sha256: "1cf14abf2716d3279db12d0657a5737cf70074a1e71d3bdf73206625e3c89ce6", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/libb/libbsd/libbsd0_0.11.7-2_amd64.deb`, sha256: "bb31cc8b40f962a85b2cec970f7f79cc704a1ae4bad24257a822055404b2c60b", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/libm/libmd/libmd0_1.0.4-2_amd64.deb`, sha256: "03539fd30c509e27101d13a56e52eda9062bdf1aefe337c07ab56def25a13eab", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/l/llvm-toolchain-19/libclang1-19_19.1.7-3~deb12u1_amd64.deb`, sha256: "0e5cf7d98563ef2c74339d608b219a2b113e7c91c2834dabaeee423ce3bf2f96", prefix: "deb" },
  ],
})
