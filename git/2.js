const native = thorn.import("../lib/native.js")
const release = thorn.import("../lib/version.js")

const version = release(thorn.version, "2.49.0")

export default native({
  name: "git",
  version,
  libraries: ["libcurl.so.4","libexpat.so.1","libz.so.1"],
  source: {
    url: `https://www.kernel.org/pub/software/scm/git/git-${version}.tar.xz`,
    checksums: "https://www.kernel.org/pub/software/scm/git/sha256sums.asc",
  },
  script: `
    make -j8 prefix="$out" NO_TCLTK=YesPlease NO_GETTEXT=YesPlease NO_PERL=YesPlease NO_PYTHON=YesPlease \
      CURL_CONFIG=/usr/bin/curl-config all install
  `,
})
