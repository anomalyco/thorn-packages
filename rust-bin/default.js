const mac = thorn.platform === "darwin-arm64"
const version = thorn.version
const triple = mac ? "aarch64-apple-darwin" : "x86_64-unknown-linux-gnu"
const std = `rust-std-${triple}`

// Minimal prebuilt Rust stage0 (rustc, cargo, host std) used only to bootstrap
// the source build of rust and break its self-hosting cycle.
const archive = `https://static.rust-lang.org/dist/rust-${version}-${triple}.tar.xz`

export default thorn.build({
  name: "rust-bin",
  version,
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime"), thorn.import("zlib")],
  source: { url: archive, checksums: `${archive}.sha256` },
  tools: mac ? [] : [thorn.import("coreutils")],
  script: `
    mkdir -p "$out"
    for component in cargo rustc ${std}; do
      cp -a "$component/." "$out/"
    done
    ${mac ? `# Upstream's rust-objcopy searches @loader_path/../lib for libLLVM.dylib,
    # which rustc ships only in $out/lib. Releases without that file need no link.
    if [ -f "$out/lib/libLLVM.dylib" ]; then
      ln -s ../../../libLLVM.dylib "$out/lib/rustlib/${triple}/lib/libLLVM.dylib"
    fi` : `# Upstream librustc_driver and libLLVM are BOLT-optimized with a trailing R E
    # PT_LOAD segment; Thorn's ELF RPATH rewriter relocates PT_DYNAMIC into that
    # non-writable segment when appending store paths, causing ld.so to SIGSEGV.
    # Bundle libgcc_s.so.1 and libz.so.1 from requires into $out/lib so their
    # existing $ORIGIN/../lib RUNPATH is already satisfied and only flipped to
    # DT_RPATH in place.
    cp -L "$deps/lib/libgcc_s.so.1" "$deps/lib/libz.so.1" "$out/lib/"`}
    mkdir -p "$out/share/licenses/rust-bin"
    cp LICENSE-APACHE LICENSE-MIT COPYRIGHT "$out/share/licenses/rust-bin/"
    if [ -d LICENSES ]; then cp -R LICENSES "$out/share/licenses/rust-bin/"; fi
  `,
})
