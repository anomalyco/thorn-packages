const native = thorn.import("../lib/native.js")

export default native({
  name: "git",
  libraries: ["libcurl.so.4","libexpat.so.1","libz.so.1"],
  source: {
    url: "https://www.kernel.org/pub/software/scm/git/git-2.49.0.tar.xz",
    sha256: "618190cf590b7e9f6c11f91f23b1d267cd98c3ab33b850416d8758f8b5a85628",
  },
  script: `
    make -j8 prefix="$out" NO_TCLTK=YesPlease NO_GETTEXT=YesPlease NO_PERL=YesPlease NO_PYTHON=YesPlease \
      CURL_CONFIG=/usr/bin/curl-config all install
  `,
})
