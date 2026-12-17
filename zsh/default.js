if (thorn.platform !== "linux-amd64") throw new Error(`zsh: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "zsh",
  version: "5.9",
  links: { "bin/zsh": "zsh-static" },
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/z/zsh/zsh-static_5.9-4+b15_amd64.deb", sha256: "d5cb242b3a4d7a536540c30b4ea003d2e7f3d18a30fc2721f6ba11fbac99bfa8", prefix: "deb" },
  ],
})
