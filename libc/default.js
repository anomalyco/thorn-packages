// Linux-only seed: Debian x86-64 Linux glibc/header bootstrap; darwin-arm64 uses the system SDK.
// Static system bootstrap: glibc, its headers, Linux UAPI headers and
// libxcrypt. Pinned to a single Debian 12 snapshot because every source build
// in the registry links against this libc and there is no earlier seed to
// compile glibc from source against. Kept minimal: runtime loader/libc,
// development headers and crt objects, kernel headers and libcrypt (split out
// of glibc in Debian 12).
if (thorn.platform !== "linux-amd64") throw new Error(`libc: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "libc",
  version: "2.36",
  sysroot: true,
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/glibc/libc6_2.36-9+deb12u14_amd64.deb", sha256: "ba4f88f73dbc3ae9055f3c20f4523bfdbaf1ad13ff95e258924f77d20b4fbedf", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/glibc/libc6-dev_2.36-9+deb12u14_amd64.deb", sha256: "0218fc2befcd784c1b0c6292c0a137ce89fad054efaa579ad083bee0f2c01aae", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/l/linux/linux-libc-dev_6.1.176-1_amd64.deb", sha256: "8bb258735b9dffbb111da778ebdd024750878e435ffd9dfcadcb6762ede6b4cf", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libx/libxcrypt/libcrypt1_4.4.33-2_amd64.deb", sha256: "f5f60a5cdfd4e4eaa9438ade5078a57741a7a78d659fcb0c701204f523e8bd29", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libx/libxcrypt/libcrypt-dev_4.4.33-2_amd64.deb", sha256: "81ccd29130f75a9e3adabc80e61921abff42f76761e1f792fa2d1bb69af7f52f", prefix: "deb" },
  ],
})
