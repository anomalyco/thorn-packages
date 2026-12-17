const gmp = thorn.import("gmp")
const zstd = thorn.import("zstd")
const libc = thorn.import("libc")
const zlib = thorn.import("zlib")
const ffi = thorn.import("ffi")
const openssl = thorn.import("openssl")
if (thorn.platform !== "linux-amd64") throw new Error(`curl: these Linux x86-64 archives don't run on ${thorn.platform}`)

export default thorn.unpack({
  name: "curl-bootstrap",
  version: "7.88.1",
  sysroot: true,
  requires: [gmp, zstd, libc, zlib, ffi, openssl],
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/c/curl/libcurl4_7.88.1-10+deb12u15_amd64.deb", sha256: "3042904de01f9c4fbdcf1452b8f81abedcf2b015f9b9deba109063322b5bd68b", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/c/curl/libcurl4-openssl-dev_7.88.1-10+deb12u15_amd64.deb", sha256: "dbd69b15ecb49331f53fbc3483b0508997e2fab551e48c53951391f254b73890", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/nghttp2/libnghttp2-14_1.52.0-1+deb12u3_amd64.deb", sha256: "5a5736cee57e51c1baed869979e6ecdbc6495e939e33203d6cfe3b6e5a149e3f", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libi/libidn2/libidn2-0_2.3.3-1+b1_amd64.deb", sha256: "d50716d5824083d667427817d506b45d3f59dc77e1ca52de000f3f62d4918afa", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/r/rtmpdump/librtmp1_2.4+20151223.gitfa8646d.1-2+b2_amd64.deb", sha256: "e1f69020dc2c466e421ec6a58406b643be8b5c382abf0f8989011c1d3df91c87", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libs/libssh2/libssh2-1_1.10.0-3+b1_amd64.deb", sha256: "d20a3ee34fa84ad8bd381e8be6e9c2c2ea32347cff5e1169c10e978d43f54f24", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libp/libpsl/libpsl5_0.21.2-1_amd64.deb", sha256: "4f0d35610204e4e754b057748719744114621f2f6f4202d846c314860a981afb", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/k/krb5/libgssapi-krb5-2_1.20.1-2+deb12u5_amd64.deb", sha256: "d8b87aea91b956b416c01a28c44ff6228315ae3b73de40acddac3dc5043607d2", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/o/openldap/libldap-2.5-0_2.5.13+dfsg-5_amd64.deb", sha256: "4b6c30f6554149c594628d945edc6003f0eea8d0cc1341638c0e71375db147ed", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/brotli/libbrotli1_1.0.9-2+b6_amd64.deb", sha256: "563b4caec1aa5e876bd3355b36e7a38e1484baf5a293b48d1e8bd22db786e4d7", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libu/libunistring/libunistring2_1.0-2_amd64.deb", sha256: "d466bbfe011d764d793c1d9d777cad9c7cf65b938e11598f27408171ad95a951", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gnutls28/libgnutls30_3.7.9-2+deb12u7_amd64.deb", sha256: "30abec8c824feb1d2d7e9000a34083cccd19d139625e1b21547e3ac53b922f8e", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/nettle/libhogweed6_3.8.1-2_amd64.deb", sha256: "ed8185c28b2cb519744a5a462dcd720d3b332c9b88a1d0002eac06dc8550cb94", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/nettle/libnettle8_3.8.1-2_amd64.deb", sha256: "45922e6e289ffd92f0f92d2bb9159e84236ff202d552a461bf10e5335b3f0261", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/k/krb5/libkrb5-3_1.20.1-2+deb12u5_amd64.deb", sha256: "c90801be09701af221b54dd502a59cb378b7284ff31e480738baca317d2f7653", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/k/krb5/libk5crypto3_1.20.1-2+deb12u5_amd64.deb", sha256: "7b6e47d15c5c9cdcd456137533d8308aeba608a54cec73b28bd59bfc4b54cf06", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/e/e2fsprogs/libcom-err2_1.47.0-2+b2_amd64.deb", sha256: "a2bac7015e78fbc0c504df3e441f3a22292f1d2d77f9ccda760057f3690e22f2", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/k/krb5/libkrb5support0_1.20.1-2+deb12u5_amd64.deb", sha256: "8b9c05f2d8d461a10d657b118f572af5bf8fd6c8f93dcef81e852c5ab0f428ab", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/c/cyrus-sasl2/libsasl2-2_2.1.28+dfsg-10_amd64.deb", sha256: "11ee190ad39f8d7af441d2c8347388b9449434c73acc67b4b372445ac4152efa", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/p11-kit/libp11-kit0_0.24.1-2_amd64.deb", sha256: "251330faddbf013f060fcdb41f4b0c037c8a6e89ba7c09b04bfcc4e3f0807b22", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libt/libtasn1-6/libtasn1-6_4.19.0-2+deb12u1_amd64.deb", sha256: "2c27c613b69be248d09432839ea3d3382f6ee27fabaa65987aa2d884cd00afda", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/k/keyutils/libkeyutils1_1.6.3-2_amd64.deb", sha256: "cfac89e6a7a54ff3c6a4f843310e25efeddaa771baeae470bd98bd588c373563", prefix: "deb" },
  ],
})
