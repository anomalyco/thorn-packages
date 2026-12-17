const version = thorn.version
if (thorn.platform !== "linux-amd64") throw new Error(`coreutils-bin: these Linux x86-64 archives don't run on ${thorn.platform}`)
const libc = thorn.import("libc")
const base = thorn.import("coreutils-bin-bootstrap")

export default thorn.build({
  name: "coreutils-bin",
  version,
  source: {
    file: "pkg.deb",
    url: `https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/c/coreutils/coreutils_${version}_amd64.deb`,
  },
  requires: [libc],
  tools: [base],
  env: { base: base.path() },
  sysroot: true,
  script: `
    tmp=$(mktemp -d)
    /bin/busybox dpkg-deb -x pkg.deb "$tmp"
    mkdir -p "$out/bin" "$out/lib"
    cp -r "$base/bin/." "$out/bin/"
    cp -r "$base/lib/." "$out/lib/"
    for sub in include share; do
      if [ -d "$base/$sub" ]; then
        mkdir -p "$out/$sub"
        cp -r "$base/$sub/." "$out/$sub/"
      fi
    done
    chmod -R u+w "$out"
    for root in "$tmp" "$tmp/usr"; do
      for sub in bin lib lib64 include; do
        if [ -d "$root/$sub" ]; then
          mkdir -p "$out/$sub"
          cp -r "$root/$sub/." "$out/$sub/"
        fi
      done
    done
    ln -sf gawk "$out/bin/awk"
  `,
})
