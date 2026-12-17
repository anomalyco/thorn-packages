const libc = thorn.import("libc")
const cxxruntime = thorn.import("cxxruntime")
if (thorn.platform !== "linux-amd64") throw new Error(`libstdcxx-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)

// Debian libstdc++ headers and link-time library for the C++ compiler seed.
const version = thorn.version

export default thorn.build({
  name: "libstdcxx-bootstrap",
  version,
  sysroot: true,
  requires: [libc, cxxruntime],
  source: {
    url: `https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libstdc++-12-dev_${version}_amd64.deb`,
    strip: 0,
  },
  script: `
    mkdir -p unpack "$out"
    tar -xJf data.tar.xz -C unpack
    cp -a unpack/usr/. "$out/"
  `,
})
