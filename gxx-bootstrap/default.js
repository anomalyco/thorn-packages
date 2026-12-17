const gcc = thorn.import("gcc-bootstrap")
const cxxruntime = thorn.import("cxxruntime")
const stdlib = thorn.import("libstdcxx-bootstrap@12.2.0-14+deb12u1")
if (thorn.platform !== "linux-amd64") throw new Error(`gxx-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)

// C++ frontend seed. The C++ counterpart of gcc-bootstrap: lets C++
// programs build from source until a C++ toolchain package can compile itself.
const version = thorn.version

export default thorn.build({
  name: "gxx-bootstrap",
  version,
  sysroot: true,
  requires: [gcc, cxxruntime, stdlib],
  source: {
    url: `https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/g++-12_${version}_amd64.deb`,
    strip: 0,
  },
  script: `
    mkdir -p unpack "$out"
    tar -xJf data.tar.xz -C unpack
    cp -a unpack/usr/. "$out/"
    mkdir -p "$out/bin"
    ln -sf g++-12 "$out/bin/g++"
    ln -sf g++-12 "$out/bin/c++"
    ln -sf x86_64-linux-gnu-g++-12 "$out/bin/x86_64-linux-gnu-g++"
  `,
})
