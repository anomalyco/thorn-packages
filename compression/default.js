if (thorn.platform !== "linux-amd64") throw new Error(`compression: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "compression",
  version: "1.0.8",
  sysroot: true,
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/bzip2/libbz2-dev_1.0.8-5+b1_amd64.deb", sha256: "df7204e188f7514ceae9c6f57c6c8b25ce8a642746fe284c6e89122ef26b7e57", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/x/xz-utils/liblzma-dev_5.4.1-1+deb12u1_amd64.deb", sha256: "0f30921b4b7ce6baa8565f2b83145158267fb77c654aa431a6fea1e239019e1f", prefix: "deb" },
  ],
})
