export default thorn.unpack({
  name: "ffi",
  version: "3.4.4",
  sysroot: true,
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/libf/libffi/libffi8_3.4.4-1_amd64.deb", sha256: "6d9f6c25c30efccce6d4bceaa48ea86c329a3432abb360a141f76ac223a4c34a", prefix: "deb" },
    { url: "https://deb.debian.org/debian/pool/main/libf/libffi/libffi-dev_3.4.4-1_amd64.deb", sha256: "89fb890aee5148f4d308a46cd8980a54fd44135f068f05b38a6ad06800bf6df3", prefix: "deb" },
  ],
})
