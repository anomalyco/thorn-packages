if (thorn.platform !== "linux-amd64") throw new Error(`tree-bin: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "tree-bin",
  version: "2.1.0",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/t/tree/tree_2.1.0-1_amd64.deb", sha256: "4c0dc6088e801285717bae2a98a7672f1e4d2eed4e918355987bc6617a8f490b", prefix: "deb" },
  ],
})
