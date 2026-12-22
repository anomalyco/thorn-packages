const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`perl is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const zlib = thorn.import("zlib", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })

export default thorn.build({
  name: "perl",
  version,
  source: {
    url: `https://www.cpan.org/src/5.0/perl-${version}.tar.xz`,
  },
  requires: mac ? [] : [libc, zlib],
  tools: mac ? [coreutils, make] : [gcc, coreutils, make, zlib, patchelf],
  sysroot: !mac,
  script: mac ? `
    sh Configure -des -Dprefix=/usr/local -Duserelocatableinc -Dcc=cc -Uuseshrplib -Dpager=/bin/cat -Dman1dir=/usr/local/share/man/man1 -Dman3dir=/usr/local/share/man/man3 -Dman1ext=1 -Dman3ext=3pm
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr/local"/* "$out/"
    rm -r "$out/usr"
    mkdir -p "$out/share/licenses/perl"
    cp Artistic Copying "$out/share/licenses/perl/" 2>/dev/null || true
  ` : `
    sh Configure -des -Dprefix="$out" -Dcc=gcc -Uuseshrplib -Dpager=/bin/cat -Dman1dir="$out/share/man/man1" -Dman3dir="$out/share/man/man3" -Dman1ext=1 -Dman3ext=3pm
    make -j8
    make install
    mkdir -p "$out/lib" "$out/share/licenses/perl"
    cp -L /usr/lib/x86_64-linux-gnu/libcrypt.so.1 "$out/lib/"
    for f in "$out/bin/perl" "$out/bin/perl5."*; do
      if [ -f "$f" ]; then patchelf --set-rpath '$ORIGIN/../lib' "$f"; fi
    done
    cp Artistic Copying "$out/share/licenses/perl/" 2>/dev/null || true
  `,
})
