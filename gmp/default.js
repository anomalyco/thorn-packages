export default thorn.unpack({
  name: "gmp",
  version: "6.2.1",
  sysroot: true,
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/g/gmp/libgmp10_6.2.1+dfsg1-1.1_amd64.deb", sha256: "187aedef2ed763f425c1e523753b9719677633c7eede660401739e9c893482bd", prefix: "deb" },
  ],
})
