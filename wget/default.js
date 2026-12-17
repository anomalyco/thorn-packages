const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const openssl = thorn.import("openssl")
const zlib = thorn.import("zlib")
const patchelf = thorn.import("patchelf")
const pkgconf = thorn.import("pkgconf")
const libc = thorn.import("libc")

const version = thorn.version

export default thorn.build({
  name: "wget",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/wget/wget-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, make, coreutils, openssl, zlib, patchelf, pkgconf],
  script: `
    ./configure --prefix="$out" --disable-nls --disable-pcre --without-libpsl --without-libidn2 --disable-iri --without-libmetalink --with-ssl=openssl --disable-dependency-tracking
    make -j6
    make install
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/lib{ssl,crypto,z}.so.* "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/wget"
    mkdir -p "$out/share/licenses/wget"
    cp COPYING "$out/share/licenses/wget/"
  `,
})
