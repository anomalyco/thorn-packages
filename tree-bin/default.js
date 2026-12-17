const version = thorn.version
if (thorn.platform !== "linux-amd64") throw new Error(`tree-bin: these Linux x86-64 archives don't run on ${thorn.platform}`)
const libc = thorn.import("libc")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "tree-bin",
  version,
  source: {
    file: "pkg.deb",
    url: `https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/t/tree/tree_${version}_amd64.deb`,
  },
  requires: [libc],
  tools: [coreutils],
  script: `
    tmp=$(mktemp -d)
    /bin/busybox dpkg-deb -x pkg.deb "$tmp"
    mkdir -p "$out/bin"
    if [ -f "$tmp/bin/tree" ]; then cp "$tmp/bin/tree" "$out/bin/"; else cp "$tmp/usr/bin/tree" "$out/bin/"; fi
    chmod 755 "$out/bin/tree"
  `,
})
