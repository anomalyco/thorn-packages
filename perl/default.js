const libc = thorn.import("libc")
const zlib = thorn.import("zlib")
if (thorn.platform !== "linux-amd64") throw new Error(`perl: these Linux x86-64 archives don't run on ${thorn.platform}`)

export default thorn.unpack({
  name: "perl",
  version: "5.36.0",
  sysroot: true,
  requires: [libc, zlib],
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/perl/perl_5.36.0-7+deb12u3_amd64.deb", sha256: "afa50ec7d9b1a407cd0187dae033644ef13578d4f3792435e0c41b962ffec0c4", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/perl/perl-base_5.36.0-7+deb12u3_amd64.deb", sha256: "8ec874926e211807cde71e1b0a2311d2534ab3539dffcb2c8553633f542efc1a", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/perl/perl-modules-5.36_5.36.0-7+deb12u3_all.deb", sha256: "3d237ccb1ea32727b6573d43c67d78337aa928a81148d36cef54b369a07c240a", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/perl/libperl5.36_5.36.0-7+deb12u3_amd64.deb", sha256: "591903643119c7e1735011369287976eccab1d79b1d2f210760e2138d0a3aa46", prefix: "deb" },
  ],
})
