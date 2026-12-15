const libc = thorn.import("libc")

export default thorn.unpack({
  name: "m4",
  version: "1.4.19",
  sysroot: true,
  requires: [libc],
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/m/m4/m4_1.4.19-3_amd64.deb", sha256: "b2dd7bfca426712416e651bb5ff6dabe7d05e4caebbac61d714dbe261b31e4c3", prefix: "deb" },
  ],
})
