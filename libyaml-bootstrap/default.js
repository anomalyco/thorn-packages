if (thorn.platform !== "linux-amd64") throw new Error(`libyaml-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)

// libyaml headers and shared library seed used to build ruby. The version is
// the Debian snapshot timestamp; the package filenames are fixed bookworm
// versions present in every snapshot in the resolver window.
const version = thorn.version

export default thorn.unpack({
  name: "libyaml-bootstrap",
  version,
  sysroot: true,
  archives: [
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/liby/libyaml/libyaml-dev_0.2.5-1_amd64.deb`, sha256: "429a3853453346d971b7a6abc3a9dde4a7bb37ead65685de0eb031871b33b8e2", prefix: "deb" },
    { url: `https://snapshot.debian.org/archive/debian/${version}/pool/main/liby/libyaml/libyaml-0-2_0.2.5-1_amd64.deb`, sha256: "207b539919a47c85bcf738677f0ccf5bbac9844f2d3f158696f518be4c4ba6c4", prefix: "deb" },
  ],
})
