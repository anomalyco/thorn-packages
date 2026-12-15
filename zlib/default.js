export default thorn.unpack({
  name: "zlib",
  version: "1.2.13.dfsg",
  sysroot: true,
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/z/zlib/zlib1g_1.2.13.dfsg-1_amd64.deb", sha256: "d7dd1d1411fedf27f5e27650a6eff20ef294077b568f4c8c5e51466dc7c08ce4", prefix: "deb" },
    { url: "https://deb.debian.org/debian/pool/main/z/zlib/zlib1g-dev_1.2.13.dfsg-1_amd64.deb", sha256: "f9ce531f60cbd5df37996af9370e0171be96902a17ec2bdbd8d62038c354094f", prefix: "deb" },
  ],
})
