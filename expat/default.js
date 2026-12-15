export default thorn.unpack({
  name: "expat",
  version: "2.5.0",
  sysroot: true,
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/e/expat/libexpat1_2.5.0-1+deb12u2_amd64.deb", sha256: "2255e62fc22a86d2c544b8a3f516da9aee19383ad5742722ab4ce7f66a30dbc8", prefix: "deb" },
    { url: "https://deb.debian.org/debian/pool/main/e/expat/libexpat1-dev_2.5.0-1+deb12u2_amd64.deb", sha256: "757279c1ce56ca88ca519e4c01cffd94e8480ce936f53fe9b0d61dc1bab20394", prefix: "deb" },
  ],
})
