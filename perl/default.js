const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const zlib = thorn.import("zlib")
const libc = mac ? null : thorn.import("libc")
// libcrypt lives in the libc seed; expose its runtime library separately so
// the RPATH does not point at the seed's glibc directory.
const libcrypt = mac ? null : thorn.compose({
  "lib/libcrypt.so.1.1.0": libc.path("lib/x86_64-linux-gnu/libcrypt.so.1.1.0"),
  "lib/libcrypt.so.1": libc.path("lib/x86_64-linux-gnu/libcrypt.so.1"),
})

export default thorn.build({
  name: "perl",
  version,
  source: {
    url: `https://www.cpan.org/src/5.0/perl-${version}.tar.xz`,
  },
  requires: mac ? [] : [libcrypt, libc, zlib],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make, zlib],
  sysroot: !mac,
  script: mac ? `
    sh Configure -des -Dprefix=/usr/local -Duserelocatableinc -Dcc=cc -Uuseshrplib -Dpager=/bin/cat -Dman1dir=/usr/local/share/man/man1 -Dman3dir=/usr/local/share/man/man3 -Dman1ext=1 -Dman3ext=3pm
    make
    make DESTDIR="$out" install
    mv "$out/usr/local"/* "$out/"
    rm -r "$out/usr"
    mkdir -p "$out/share/licenses/perl"
    cp Artistic Copying "$out/share/licenses/perl/" 2>/dev/null || true
  ` : `
    sh Configure -des -Dprefix="$out" -Dcc=gcc -Uuseshrplib -Dpager=/bin/cat -Dman1dir="$out/share/man/man1" -Dman3dir="$out/share/man/man3" -Dman1ext=1 -Dman3ext=3pm
    make
    make install
    mkdir -p "$out/share/licenses/perl"
    cp Artistic Copying "$out/share/licenses/perl/" 2>/dev/null || true
  `,
})
