// Minimal Debian 12 seed that breaks the GCC self-hosting cycle: the C and C++
// compilers and binutils plus the runtime libraries the seed itself links
// against. Support libraries (gmp/mpfr/mpc/isl/zlib) are duplicated only as
// runtime sonames here so the seed runs; source builds get headers and link
// libraries from the source-built packages.
const cxxruntime = thorn.import("cxxruntime")
const libc = thorn.import("libc")
if (thorn.platform !== "linux-amd64") throw new Error(`gcc-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "gcc-bootstrap",
  version: "12.2.0",
  sysroot: true,
  links: {"bin/cc":"gcc","bin/c++":"g++-12","bin/g++":"g++-12"},
  requires: [libc, cxxruntime],
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gmp/libgmp10_6.2.1+dfsg1-1.1_amd64.deb", sha256: "187aedef2ed763f425c1e523753b9719677633c7eede660401739e9c893482bd", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libz/libzstd/libzstd1_1.5.4+dfsg2-5_amd64.deb", sha256: "6315b5ac38b724a710fb96bf1042019398cb656718b1522279a5185ed39318fa", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/z/zlib/zlib1g_1.2.13.dfsg-1_amd64.deb", sha256: "d7dd1d1411fedf27f5e27650a6eff20ef294077b568f4c8c5e51466dc7c08ce4", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-defaults/gcc_12.2.0-3_amd64.deb", sha256: "bb63b0fb2797e2a3a294dab8a02614930c557ec1f4ea96637c244b8b5f87e630", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/gcc-12_12.2.0-14+deb12u1_amd64.deb", sha256: "b46f33cc2ec245e435e043807038cecf4b201ef004800e9dfc1455240360e49d", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-defaults/cpp_12.2.0-3_amd64.deb", sha256: "a63db920f7aa1857a57beab185423deffb6111fa09437a99bbb4ef724fb7ba78", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/cpp-12_12.2.0-14+deb12u1_amd64.deb", sha256: "fedbb98e877adde83c983c6071537ea25ac52b277ac6e4637d85025949ca1454", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/binutils/binutils_2.40-2_amd64.deb", sha256: "83c3e20b53e1fbd84d764c3ba27d26a0376e361ae5d7fb37120196934dd87424", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/binutils/binutils-common_2.40-2_amd64.deb", sha256: "ab314134f43a0891a48f69a9bc33d825da748fa5e0ba2bebb7a5c491b026f1a0", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/binutils/binutils-x86-64-linux-gnu_2.40-2_amd64.deb", sha256: "2d7ea8a570d768224d7f2424abbe6f373d2154865a1fa7f56c80d43ecf492521", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/binutils/libbinutils_2.40-2_amd64.deb", sha256: "fcf55b99e5f8a78f3c8ce9b6957f1024f394cf20c196b100d308a57e43547710", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/binutils/libctf0_2.40-2_amd64.deb", sha256: "3fb7b6f326be3fae4a87a3d33b9269bd06c1e4346a24bd737f265067e3b7427f", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/binutils/libctf-nobfd0_2.40-2_amd64.deb", sha256: "ef1dfcf22de41ea90ebd3d505447ccccd999e96b85aa777a1d7d981dc3b347aa", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/binutils/libgprofng0_2.40-2_amd64.deb", sha256: "a3c4092d84f19d13caf90f3c96eec53db8819f0e3a5247434944d71ed75fa53d", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/j/jansson/libjansson4_2.14-2_amd64.deb", sha256: "3fc9742f9f1a37bcb9931df6074b4d1483419ef832ad5349f47323e75fc27864", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/i/isl/libisl23_0.25-1.1_amd64.deb", sha256: "ebff0b2f8b220c74224197523019366e97ee4770d464bebc48e4865114e4da0e", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/m/mpclib3/libmpc3_1.3.1-1_amd64.deb", sha256: "d7f79544790e44f9b0c8cb9034a18c58d37f8702a15f32539050718679e52f80", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/m/mpfr4/libmpfr6_4.2.0-1_amd64.deb", sha256: "37b7a2b4e78890b6a074777f27b96c84f58e81558ba08410c2b6c0ca4a4ad77b", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libgcc-12-dev_12.2.0-14+deb12u1_amd64.deb", sha256: "d720259380a84f2ffc6fe516eff5cbe9c8a005138e8d6a5748747ba4b3404a82", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libgomp1_12.2.0-14+deb12u1_amd64.deb", sha256: "48fec46bda7f5b1638b9e959889bfbc20491247d402d120bb152687eb48143d7", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libasan8_12.2.0-14+deb12u1_amd64.deb", sha256: "e7ac5d797d7d438a130674a8e463530f06aa02ecf919ca054d75eaa2f7849ec7", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libtsan2_12.2.0-14+deb12u1_amd64.deb", sha256: "06906663d644a75a1a836382ecd80b61461129c06f02935ce408b25809f6c958", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libubsan1_12.2.0-14+deb12u1_amd64.deb", sha256: "744f52adf00ffd45d44806b1c7e802a36bd27e479c9bc8457128fde357faa530", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/liblsan0_12.2.0-14+deb12u1_amd64.deb", sha256: "d234ab339c0ba31a4fb44e2334cf5a8d15b87f2c2f9e74fadfaa877f92dcf22a", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libquadmath0_12.2.0-14+deb12u1_amd64.deb", sha256: "3f0c9a4c730da2fdab001cae596625438598fd2996d29d888feeb4c1cdc9011f", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/g++-12_12.2.0-14+deb12u1_amd64.deb", sha256: "68b182badae4ace7d472f1393c559d3532a95a2d70817498b10bb481d2627251", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libstdc++-12-dev_12.2.0-14+deb12u1_amd64.deb", sha256: "d28def6c23630432b57cb38a4c2fd67a79d4e0484027386ca6e8d6005c3d7a73", prefix: "deb" },
  ],
})
