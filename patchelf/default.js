const libc = thorn.import("libc")
const cxxruntime = thorn.import("cxxruntime")
if (thorn.platform !== "linux-amd64") throw new Error(`patchelf: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "patchelf",
  version: "0.14.3",
  sysroot: true,
  requires: [libc, cxxruntime],
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/patchelf/patchelf_0.14.3-1+b1_amd64.deb", sha256: "0364b90e81faabbb9569076063952c7bcbf07f83d954a2f2602a163d65be60e6", prefix: "deb" },
  ],
})
