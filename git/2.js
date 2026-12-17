// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
if (thorn.platform !== "linux-amd64") throw new Error("git is only available for linux-amd64, not " + thorn.platform)
const gcc = thorn.import("gcc")
const zlib = thorn.import("zlib")
const zstd = thorn.import("zstd")
const gmp = thorn.import("gmp")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const perl = thorn.import("perl")
const curl = thorn.import("curl")
const openssl = thorn.import("openssl")
const expat = thorn.import("expat")
const ffi = thorn.import("ffi")

const version = thorn.version

export default thorn.build({
  name: "git",
  version,
  tools: [gcc, zlib, zstd, gmp, make, coreutils, perl, curl, openssl, expat, ffi],
  source: {
    url: `https://www.kernel.org/pub/software/scm/git/git-${version}.tar.xz`,
    checksums: "https://www.kernel.org/pub/software/scm/git/sha256sums.asc",
  },
  script: `
    mkdir -p "$out/lib/runtime"
    cp -a /usr/lib/x86_64-linux-gnu/lib{curl,expat,z,zstd,gmp,ssl,crypto,ssh2,keyutils,brotlicommon,brotlidec,idn2,psl,unistring,nghttp2,com_err,gssapi_krb5,k5crypto,krb5,krb5support,ldap-2.5,lber-2.5,sasl2,gnutls,nettle,hogweed,ffi,p11-kit,tasn1,rtmp}.so.* "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    make -j8 LDFLAGS="$LDFLAGS" prefix="$out" INSTALL_SYMLINKS=YesPlease NO_RUST=YesPlease NO_TCLTK=YesPlease NO_GETTEXT=YesPlease NO_PERL=YesPlease NO_PYTHON=YesPlease \
      CURL_CONFIG=/usr/bin/curl-config all install
    mkdir -p "$out/share/licenses/git"
    cp COPYING "$out/share/licenses/git/"
  `,
})
