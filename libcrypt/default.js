// Linux-only seed: Debian x86-64 libxcrypt runtime and development headers.
// Static system bootstrap: libcrypt was split out of glibc in Debian 12 and is
// pinned to the same Debian 12 snapshot as libc. Kept separate from libc so
// packages that link libcrypt get a store RPATH entry for it.
export default thorn.unpack({
  name: "libcrypt",
  version: "4.4.33",
  sysroot: true,
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libx/libxcrypt/libcrypt1_4.4.33-2_amd64.deb", sha256: "f5f60a5cdfd4e4eaa9438ade5078a57741a7a78d659fcb0c701204f523e8bd29", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libx/libxcrypt/libcrypt-dev_4.4.33-2_amd64.deb", sha256: "81ccd29130f75a9e3adabc80e61921abff42f76761e1f792fa2d1bb69af7f52f", prefix: "deb" },
  ],
})
