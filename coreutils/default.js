const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`coreutils is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const make = thorn.import("make")

// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
export default thorn.build({
  name: "coreutils",
  requires: mac ? [] : [libc],
  tools: mac ? [make] : [gcc, make],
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
