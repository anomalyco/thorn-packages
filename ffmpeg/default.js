const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const openssl = thorn.import("openssl")
const zlib = thorn.import("zlib")

export default thorn.build({
  name: "ffmpeg",
  version,
  source: {
    url: `https://ffmpeg.org/releases/ffmpeg-${version}.tar.xz`,
  },
  requires: mac ? [openssl, zlib] : [thorn.import("libc"), openssl, zlib],
  tools: mac ? [coreutils, make, openssl, zlib] : [thorn.import("gcc"), coreutils, make, openssl, zlib],
  sysroot: !mac,
  env: mac ? { openssl: openssl.path(), zlib: zlib.path() } : {},
  script: mac ? `
    ./configure --prefix=/usr/local --enable-shared --disable-static --disable-doc --disable-x86asm --enable-zlib --enable-openssl \
      --extra-cflags="-I$openssl/include -I$zlib/include" --extra-ldflags="-L$openssl/lib -L$zlib/lib"
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/ffmpeg"
    cp COPYING.* "$out/share/licenses/ffmpeg/"
  ` : `
    export LDFLAGS="-L/usr/lib/x86_64-linux-gnu"
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --enable-shared --disable-static --disable-doc --disable-x86asm --enable-zlib --enable-openssl
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/ffmpeg"
    cp COPYING.* "$out/share/licenses/ffmpeg/"
  `,
})
