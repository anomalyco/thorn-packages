if (thorn.platform !== "linux-amd64") throw new Error(`openssl: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "openssl",
  version: "3.0.20",
  sysroot: true,
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/o/openssl/libssl3_3.0.20-1~deb12u2_amd64.deb", sha256: "89be24b41bff568ee6e7caf5680a3d808e80315ed92e407056ce0fa7a5bda025", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/o/openssl/libssl-dev_3.0.20-1~deb12u2_amd64.deb", sha256: "43ef5c109056b1507a0972631ee8292e727029aeda1516b4672cb041730ae3af", prefix: "deb" },
  ],
})
