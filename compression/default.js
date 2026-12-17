const bzip2 = thorn.import("bzip2")
const liblzma = thorn.import("liblzma")

// Compatibility package for consumers that import the old combined development
// library bundle. The actual libraries are built from source in bzip2 and liblzma.
export default thorn.build({
  name: "compression",
  tools: [bzip2, liblzma],
  script: `
    mkdir -p "$out/include" "$out/lib/x86_64-linux-gnu/pkgconfig"
    cp /usr/include/bzlib.h "$out/include/"
    cp -a /usr/include/lzma.h /usr/include/lzma "$out/include/"
    cp -a /usr/lib/x86_64-linux-gnu/libbz2.a "$out/lib/x86_64-linux-gnu/"
    cp -a /usr/lib/x86_64-linux-gnu/libbz2.so* "$out/lib/x86_64-linux-gnu/"
    cp -a /usr/lib/x86_64-linux-gnu/liblzma.a "$out/lib/x86_64-linux-gnu/"
    cp -a /usr/lib/x86_64-linux-gnu/liblzma.so* "$out/lib/x86_64-linux-gnu/"
    if [ -f /usr/lib/x86_64-linux-gnu/pkgconfig/liblzma.pc ]; then
      cp /usr/lib/x86_64-linux-gnu/pkgconfig/liblzma.pc "$out/lib/x86_64-linux-gnu/pkgconfig/"
    fi
  `,
  sysroot: true,
})
