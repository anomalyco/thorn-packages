const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`openssl is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const perl = thorn.import("perl")
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })

export default thorn.build({
  name: "openssl",
  version,
  source: {
    url: `https://github.com/openssl/openssl/releases/download/openssl-${version}/openssl-${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [coreutils, make, perl] : [gcc, coreutils, make, perl, patchelf],
  sysroot: !mac,
  script: mac ? `
    perl ./Configure darwin64-arm64-cc --prefix=/usr/local --openssldir=/etc/ssl no-shared no-tests
    make -j8
    make DESTDIR="$out" install_sw
    mv "$out/usr/local"/* "$out/"
    rm -r "$out/usr"
    sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc
    mkdir -p "$out/share/licenses/openssl"
    cp LICENSE "$out/share/licenses/openssl/" 2>/dev/null || cp LICENSE.txt "$out/share/licenses/openssl/"
  ` : `
    perl ./Configure linux-x86_64 --prefix=/usr --libdir=lib/x86_64-linux-gnu --openssldir=/usr/etc/ssl shared no-tests
    make -j8
    make DESTDIR="$out" install_sw
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    patchelf --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/openssl"
    mkdir -p "$out/share/licenses/openssl"
    cp LICENSE "$out/share/licenses/openssl/" 2>/dev/null || cp LICENSE.txt "$out/share/licenses/openssl/"
  `,
})
