const gcc = thorn.import("gcc-bootstrap")
if (thorn.platform !== "linux-amd64") throw new Error(`gxx-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)

// C++ frontend and standard library headers seed (gcc-bootstrap is C only).
// The version is the Debian snapshot timestamp; the package filenames are the
// fixed bookworm versions present in every snapshot in the resolver window.
const version = thorn.version

export default thorn.unpack({
  name: "gxx-bootstrap",
  version,
  sysroot: true,
  requires: [gcc],
  links: { "bin/g++": "g++-12", "bin/c++": "g++-12" },
  archives: [
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/g/gcc-12/g++-12_12.2.0-14+deb12u1_amd64.deb`, sha256: "68b182badae4ace7d472f1393c559d3532a95a2d70817498b10bb481d2627251", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/g/gcc-12/libstdc++-12-dev_12.2.0-14+deb12u1_amd64.deb`, sha256: "d28def6c23630432b57cb38a4c2fd67a79d4e0484027386ca6e8d6005c3d7a73", prefix: "deb" },
  ],
})
