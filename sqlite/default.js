export default thorn.unpack({
  name: "sqlite",
  version: "3.40.1",
  sysroot: true,
  archives: [
    { url: "https://deb.debian.org/debian/pool/main/s/sqlite3/libsqlite3-0_3.40.1-2+deb12u2_amd64.deb", sha256: "a8d78b40e9b4e422224aeebfe0e4dfc243f6acf3532490b0c05480d4283d41e2", prefix: "deb" },
    { url: "https://deb.debian.org/debian/pool/main/s/sqlite3/libsqlite3-dev_3.40.1-2+deb12u2_amd64.deb", sha256: "afb550eb103e717000a2c7adae2e06e3eebd2952bf7d243ae2f1ca8594307563", prefix: "deb" },
  ],
})
