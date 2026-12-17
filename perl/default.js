const libc = thorn.import("libc")
const zlib = thorn.import("zlib")
const gcc = thorn.import("gcc")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const patchelf = thorn.import("patchelf")

const version = thorn.version

export default thorn.build({
  name: "perl",
  version,
  source: {
    url: `https://www.cpan.org/src/5.0/perl-${version}.tar.xz`,
  },
  requires: [libc, zlib],
  tools: [gcc, coreutils, make, zlib, patchelf],
  sysroot: true,
  script: `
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
