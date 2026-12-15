const libc = thorn.import("libc")

export default thorn.unpack({
  name: "pkgconf",
  version: "1.8.1",
  sysroot: true,
  requires: [libc],
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/p/pkgconf/pkgconf_1.8.1-1_amd64.deb", sha256: "4e3ce982b5fedc6c6119268435504a64f5ffcc6d93aaecaea902d816eba1215f", prefix: "deb" },
    { url: "https://deb.debian.org/debian/pool/main/p/pkgconf/pkgconf-bin_1.8.1-1_amd64.deb", sha256: "8fb5a8f83e46ad04b4cf02651ceec56c0611a335cf0d30780d859a95d0400174", prefix: "deb" },
    { url: "https://deb.debian.org/debian/pool/main/p/pkgconf/libpkgconf3_1.8.1-1_amd64.deb", sha256: "da01fb901123ae498c36387a32240e09e1f2866810146c5a574273f7eaf31093", prefix: "deb" },
  ],
})
