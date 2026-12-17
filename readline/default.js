if (thorn.platform !== "linux-amd64") throw new Error(`readline: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "readline",
  version: "8.2",
  sysroot: true,
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/r/readline/libreadline-dev_8.2-1.3_amd64.deb", sha256: "23b2f03bc073dcd3ac4638675ddccbda2e8d7348bb83dd648c55dfb8077e8672", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libncurses-dev_6.4-4_amd64.deb", sha256: "2ad228835756feb118bb131b32834bd23a09047e4de408cc5204cbb5dce0e4bb", prefix: "deb" },
  ],
})
