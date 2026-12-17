const gcc = thorn.import("gcc")
if (thorn.platform !== "linux-amd64") throw new Error(`gxx-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)

// C++ compiler and standard library headers needed to build C++ sources.
export default thorn.unpack({
  name: "gxx-bootstrap",
  version: "12.2.0",
  sysroot: true,
  requires: [gcc],
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-defaults/g++_12.2.0-3_amd64.deb", sha256: "26c451a660728cf7c15548a281e17eef2f36fab28499371e83fc2d3accb499d7", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/g++-12_12.2.0-14+deb12u1_amd64.deb", sha256: "68b182badae4ace7d472f1393c559d3532a95a2d70817498b10bb481d2627251", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libstdc++-12-dev_12.2.0-14+deb12u1_amd64.deb", sha256: "d28def6c23630432b57cb38a4c2fd67a79d4e0484027386ca6e8d6005c3d7a73", prefix: "deb" },
  ],
})
