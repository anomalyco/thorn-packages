const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const make = thorn.import("make")

// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
export default thorn.build({
  name: "coreutils",
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make] : [thorn.import("gcc-bootstrap@20261215T082954Z"), make],
  // Merged into the build sandbox's /usr, so #!/usr/bin/env scripts run.
  sysroot: !mac,
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/coreutils/coreutils-${version}.tar.xz`,
  },
  script: mac ? `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr/local --disable-nls
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr/local"/* "$out/"
    rm -r "$out/usr"
    rm -f "$out/share/info/dir"
    mkdir -p "$out/share/licenses/coreutils"
    cp COPYING "$out/share/licenses/coreutils/"
  ` : `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    rm -f "$out/share/info/dir"
    mkdir -p "$out/share/licenses/coreutils"
    cp COPYING "$out/share/licenses/coreutils/"
  `,
})
