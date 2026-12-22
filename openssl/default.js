const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const perl = thorn.import("perl")

export default thorn.build({
  name: "openssl",
  version,
  source: {
    url: `https://github.com/openssl/openssl/releases/download/openssl-${version}/openssl-${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make, perl] : [thorn.import("gcc"), coreutils, make, perl],
  sysroot: !mac,
  script: mac ? `
    perl ./Configure darwin64-arm64-cc --prefix=/usr/local --openssldir=/etc/ssl no-shared no-tests
    make
    stage_install /usr/local make DESTDIR="$out" install_sw
    sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc
    mkdir -p "$out/share/licenses/openssl"
    cp LICENSE "$out/share/licenses/openssl/" 2>/dev/null || cp LICENSE.txt "$out/share/licenses/openssl/"
  ` : `
    export LDFLAGS="-Wl,--disable-new-dtags -Wl,-rpath,'\\$\\$ORIGIN/../lib/x86_64-linux-gnu'"
    perl ./Configure linux-x86_64 --prefix=/usr --libdir=lib/x86_64-linux-gnu --openssldir=/etc/ssl shared no-tests
    make
    stage_install /usr make DESTDIR="$out" install_sw
    mkdir -p "$out/share/licenses/openssl"
    cp LICENSE "$out/share/licenses/openssl/" 2>/dev/null || cp LICENSE.txt "$out/share/licenses/openssl/"
  `,
})
