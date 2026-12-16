if (thorn.platform !== "linux-amd64") throw new Error(`htop is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "htop-debian",
  version: "3.2.2",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/h/htop/htop_3.2.2-2_amd64.deb", sha256: "03f3b6ed16e96621add9577c92349d7000d13b2ae341faa28a3dfe7f7a0ff7d2", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libncursesw6_6.4-4_amd64.deb", sha256: "98fa7a53dc565a38b65fb70422ad08001bf5361d8fbc74255280c329996a6bec", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libn/libnl3/libnl-3-200_3.7.0-0.2+b1_amd64.deb", sha256: "d1fc3e9eb8e79b4c96b0a64c3d8c9e068ae2f665cab71bd19f417ffd0453a890", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libn/libnl3/libnl-genl-3-200_3.7.0-0.2+b1_amd64.deb", sha256: "1f7b198f5d87659f815140ed41c1517b2fe41ba62c5b15b0bafdcc2d61801871", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libtinfo6_6.4-4_amd64.deb", sha256: "072d908f38f51090ca28ca5afa3b46b2957dc61fe35094c0b851426859a49a51", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "htop",
  version: "3.2.2",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    cp "$pkg/bin/htop" "$out/bin/"
    chmod 755 "$out/bin/htop"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/htop"
  `,
})
