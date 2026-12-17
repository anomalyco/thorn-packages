const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`compression is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const bzip2 = thorn.import("bzip2")
const liblzma = thorn.import("liblzma")

// Compatibility package for consumers that import the old combined development
// library bundle. The actual libraries are built from source in bzip2 and liblzma.
export default thorn.build({
  name: "compression",
  tools: [bzip2, liblzma],
  env: mac ? { bzip2: bzip2.path(), liblzma: liblzma.path() } : {},
  sysroot: !mac,
  script: mac ? `
    mkdir -p "$out/include" "$out/lib"
    cp "$bzip2/include/bzlib.h" "$out/include/"
    cp -R "$liblzma/include/lzma.h" "$liblzma/include/lzma" "$out/include/"
    cp -R "$bzip2/lib/." "$out/lib/"
    cp -R "$liblzma/lib/." "$out/lib/"
  ` : `
    mkdir -p "$out/include" "$out/lib/x86_64-linux-gnu"
    cp /usr/include/bzlib.h "$out/include/"
    cp -a /usr/include/lzma.h /usr/include/lzma "$out/include/"
    cp -a /usr/lib/x86_64-linux-gnu/libbz2.a /usr/lib/x86_64-linux-gnu/libbz2.so* "$out/lib/x86_64-linux-gnu/"
    cp -a /usr/lib/x86_64-linux-gnu/liblzma.a /usr/lib/x86_64-linux-gnu/liblzma.so* "$out/lib/x86_64-linux-gnu/"
    if [ -d /usr/lib/x86_64-linux-gnu/pkgconfig ]; then
      cp -a /usr/lib/x86_64-linux-gnu/pkgconfig/liblzma.pc "$out/lib/x86_64-linux-gnu/" 2>/dev/null || true
    fi
  `,
})
