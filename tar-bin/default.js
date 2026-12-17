const version = thorn.version
if (thorn.platform !== "linux-amd64") throw new Error(`tar-bin is only available for linux-amd64, not ${thorn.platform}`)
const libc = thorn.import("libc")
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")

export default thorn.build({
  name: "tar-bin",
  version,
  source: {
    file: "pkg.deb",
    url: `https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/t/tar/tar_${version}_amd64.deb`,
  },
  requires: [libc],
  tools: [coreutils, patchelf],
  script: `
    tmp=$(mktemp -d)
    /bin/busybox dpkg-deb -x pkg.deb "$tmp"
    mkdir -p "$out/bin" "$out/lib/x86_64-linux-gnu"
    if [ -f "$tmp/bin/tar" ]; then cp "$tmp/bin/tar" "$out/bin/"; else cp "$tmp/usr/bin/tar" "$out/bin/"; fi
    chmod 755 "$out/bin/tar"
    cp -aL /usr/lib/x86_64-linux-gnu/libacl.so* /usr/lib/x86_64-linux-gnu/libselinux.so* /usr/lib/x86_64-linux-gnu/libpcre2-8.so* "$out/lib/x86_64-linux-gnu/"
    for root in "$tmp" "$tmp/usr"; do
      if [ -d "$root/share" ]; then mkdir -p "$out/share"; cp -R "$root/share/." "$out/share/"; fi
    done
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/tar"
  `,
})
