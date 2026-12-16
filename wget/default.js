if (thorn.platform !== "linux-amd64") throw new Error(`wget is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "wget-debian",
  version: "1.21.3",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/w/wget/wget_1.21.3-1+deb12u1_amd64.deb", sha256: "b389052d1d8a8cacec4f0380d9ee54e8082bfbebe374299be95b5286c9380f80", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gnutls28/libgnutls30_3.7.9-2+deb12u7_amd64.deb", sha256: "30abec8c824feb1d2d7e9000a34083cccd19d139625e1b21547e3ac53b922f8e", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libi/libidn2/libidn2-0_2.3.3-1+b1_amd64.deb", sha256: "d50716d5824083d667427817d506b45d3f59dc77e1ca52de000f3f62d4918afa", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/nettle/libnettle8_3.8.1-2_amd64.deb", sha256: "45922e6e289ffd92f0f92d2bb9159e84236ff202d552a461bf10e5335b3f0261", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/pcre2/libpcre2-8-0_10.42-1_amd64.deb", sha256: "030db54f4d76cdfe2bf0e8eb5f9efea0233ab3c7aa942d672c7b63b52dbaf935", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libp/libpsl/libpsl5_0.21.2-1_amd64.deb", sha256: "4f0d35610204e4e754b057748719744114621f2f6f4202d846c314860a981afb", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/u/util-linux/libuuid1_2.38.1-5+deb12u3_amd64.deb", sha256: "5fff398321da62d28a842bcbabd193d72ae21724962c029dc32b1dc6b2deaeaf", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/z/zlib/zlib1g_1.2.13.dfsg-1_amd64.deb", sha256: "d7dd1d1411fedf27f5e27650a6eff20ef294077b568f4c8c5e51466dc7c08ce4", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gmp/libgmp10_6.2.1+dfsg1-1.1_amd64.deb", sha256: "187aedef2ed763f425c1e523753b9719677633c7eede660401739e9c893482bd", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/nettle/libhogweed6_3.8.1-2_amd64.deb", sha256: "ed8185c28b2cb519744a5a462dcd720d3b332c9b88a1d0002eac06dc8550cb94", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/p11-kit/libp11-kit0_0.24.1-2_amd64.deb", sha256: "251330faddbf013f060fcdb41f4b0c037c8a6e89ba7c09b04bfcc4e3f0807b22", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libt/libtasn1-6/libtasn1-6_4.19.0-2+deb12u1_amd64.deb", sha256: "2c27c613b69be248d09432839ea3d3382f6ee27fabaa65987aa2d884cd00afda", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libu/libunistring/libunistring2_1.0-2_amd64.deb", sha256: "d466bbfe011d764d793c1d9d777cad9c7cf65b938e11598f27408171ad95a951", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libf/libffi/libffi8_3.4.4-1_amd64.deb", sha256: "6d9f6c25c30efccce6d4bceaa48ea86c329a3432abb360a141f76ac223a4c34a", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "wget",
  version: "1.21.3",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    cp "$pkg/bin/wget" "$out/bin/"
    chmod 755 "$out/bin/wget"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/wget"
  `,
})
