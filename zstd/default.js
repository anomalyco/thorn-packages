export default thorn.unpack({
  name: "zstd",
  version: "1.5.4",
  sysroot: true,
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/libz/libzstd/libzstd1_1.5.4+dfsg2-5_amd64.deb", sha256: "6315b5ac38b724a710fb96bf1042019398cb656718b1522279a5185ed39318fa", prefix: "deb" },
  ],
})
