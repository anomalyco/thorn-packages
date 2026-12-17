const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`bzip2 is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "bzip2",
  version,
  source: {
    url: `https://sourceware.org/pub/bzip2/bzip2-${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [coreutils, make] : [gcc, coreutils, make],
  sysroot: !mac,
  script: mac ? `
    make CC=cc CFLAGS="-O2 -Wall" -j4
    mkdir -p "$out/bin" "$out/include" "$out/lib" "$out/share/licenses/bzip2"
    cp bzip2 "$out/bin/bzip2"
    chmod 755 "$out/bin/bzip2"
    ln -s bzip2 "$out/bin/bunzip2"
    ln -s bzip2 "$out/bin/bzcat"
    install -m644 bzlib.h "$out/include/"
    install -m644 libbz2.a "$out/lib/"
    cp LICENSE "$out/share/licenses/bzip2/"
  ` : `
    make -f Makefile-libbz2_so CC=gcc CFLAGS="-fPIC -O2 -Wall"
    make CC=gcc CFLAGS="-fPIC -O2 -Wall" -j4
    mkdir -p "$out/bin" "$out/include" "$out/lib/x86_64-linux-gnu" "$out/share/licenses/bzip2"
    install -m755 bzip2 "$out/bin/"
    ln -s bzip2 "$out/bin/bunzip2"
    ln -s bzip2 "$out/bin/bzcat"
    install -m644 bzlib.h "$out/include/"
    install -m644 libbz2.a "$out/lib/x86_64-linux-gnu/"
    cp -P libbz2.so* "$out/lib/x86_64-linux-gnu/"
    ln -sf libbz2.so.1.0.8 "$out/lib/x86_64-linux-gnu/libbz2.so.1"
    ln -sf libbz2.so.1.0.8 "$out/lib/x86_64-linux-gnu/libbz2.so"
    cp LICENSE "$out/share/licenses/bzip2/"
  `,
})
