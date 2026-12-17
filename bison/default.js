const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`bison is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const m4 = thorn.import("m4")

export default thorn.build({
  name: "bison",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/bison/bison-${version}.tar.xz`,
  },
  requires: mac ? [m4] : [libc, m4],
  tools: mac ? [coreutils, make, m4] : [gcc, coreutils, make, m4],
  sysroot: !mac,
  script: mac ? `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/bison"
    cp COPYING "$out/share/licenses/bison/"
  ` : `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/bison"
    cp COPYING "$out/share/licenses/bison/"
  `,
})
