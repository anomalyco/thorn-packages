const m4 = thorn.import("m4")
if (thorn.platform !== "linux-amd64") throw new Error(`flex: these Linux x86-64 archives don't run on ${thorn.platform}`)

export default thorn.unpack({
  name: "flex",
  version: "2.6.4",
  sysroot: true,
  requires: [m4],
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/f/flex/flex_2.6.4-8.2_amd64.deb", sha256: "da3fd55dbb6aff4f7b3187580813e0ef707d0c596402e37c8fd144df60003636", prefix: "deb" },
  ],
})
