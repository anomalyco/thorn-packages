const libc = thorn.import("libc")

export default thorn.unpack({
  name: "make",
  version: "4.3",
  sysroot: true,
  requires: [libc],
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/m/make-dfsg/make_4.3-4.1_amd64.deb", sha256: "a1a83af8cbd854af887b72ad196b1f4af58387815e21ced1000253a116a46e2a", prefix: "deb" },
  ],
})
