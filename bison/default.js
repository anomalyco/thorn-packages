const m4 = thorn.import("m4")
if (thorn.platform !== "linux-amd64") throw new Error(`bison: these Linux x86-64 archives don't run on ${thorn.platform}`)

export default thorn.unpack({
  name: "bison",
  version: "3.8.2",
  sysroot: true,
  requires: [m4],
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/bison/bison_3.8.2+dfsg-1+b1_amd64.deb", sha256: "a414afd7519c53bfa33415ba5b951bc8b4906877004c49723ffda50a6033c3e8", prefix: "deb" },
  ],
})
