// Linux-only seed: Debian x86-64 headers and shared libraries needed to build
// OpenJDK (alsa, cups, fontconfig, freetype, expat, libpng); darwin-arm64 uses
// Apple's SDK libraries instead.
const version = thorn.version
const libc = thorn.import("libc")
if (thorn.platform !== "linux-amd64") throw new Error(`jdk-deps-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "jdk-deps-bootstrap",
  version,
  sysroot: true,
  requires: [libc],
  archives: [
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/a/alsa-lib/libasound2-dev_1.2.8-1+b1_amd64.deb`, sha256: "6eddd5b43c03cdd769f6b6f4506abcbc84c19d4bada2b3036d1fd921a9875d7a", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/a/alsa-lib/libasound2_1.2.8-1+b1_amd64.deb`, sha256: "44c77b076a7b11ae99712439022d822245b1994c435da564ebd320bb676faf4c", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/c/cups/libcups2-dev_2.4.2-3+deb12u9_amd64.deb`, sha256: "79cbfe2d4b9011f6661ad19d9bee1224b05e5d733a700aa64df37551b68f5d95", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/c/cups/libcups2_2.4.2-3+deb12u9_amd64.deb`, sha256: "8dbfd3b7cd81166a2d79bb7e3898b0203fec05c7e927f60e207122a1e36b95c8", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/f/fontconfig/libfontconfig1-dev_2.14.1-4_amd64.deb`, sha256: "b738296a7eaae3b5c280e29588f33f908cc05500d927d270aea747be81a3e019", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/f/fontconfig/libfontconfig1_2.14.1-4_amd64.deb`, sha256: "16ee38d374e064f534116dc442b086ef26f9831f1c0af7e5fb4fe4512e700649", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/f/freetype/libfreetype-dev_2.12.1+dfsg-5+deb12u4_amd64.deb`, sha256: "5fa327ae78e645cff5a2aadad92ca3640abc5cee7ad5368d7551bea8930202af", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/f/freetype/libfreetype6_2.12.1+dfsg-5+deb12u4_amd64.deb`, sha256: "8043e479f73f29992d652e3f9dfe8b17f9780c7ea6330afe379ec5f9f188ac44", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/e/expat/libexpat1_2.5.0-1+deb12u2_amd64.deb`, sha256: "2255e62fc22a86d2c544b8a3f516da9aee19383ad5742722ab4ce7f66a30dbc8", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/libp/libpng1.6/libpng16-16_1.6.39-2+deb12u5_amd64.deb`, sha256: "a56d64bfaa9da12aafb83347909e62e6fd5fd251e6b34c194065911a30359978", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/f/fontconfig/libfontconfig-dev_2.14.1-4_amd64.deb`, sha256: "74f4bbde5795e4fb4c453308bd0eb8ef45d7ade3cf11b3c18394f9e2c15d28df", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/c/cups/libcupsimage2-dev_2.4.2-3+deb12u9_amd64.deb`, sha256: "26ca3889d85aecd60d9d2a9e356e15bf34eda729259607fd419f947c43cb4cdc", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/c/cups/libcupsimage2_2.4.2-3+deb12u9_amd64.deb`, sha256: "1262239a5f039a2688ee7722d210da99db0fcf707e47f37243a243591510899c", prefix: "deb" },
  ],
})
