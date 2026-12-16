export default thorn.build({
  name: "scc-bin",
  version: "4.1.0",
  source: {
    url: "https://github.com/boyter/scc/releases/download/v4.1.0/scc_Linux_x86_64.tar.gz",
    sha256: "c7328436d3027f4357d3d7853f7dc3ac2bbcb4ca08f1adad91a27c593884079b",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp scc "$out/bin/scc"
    chmod 755 "$out/bin/scc"
  `,
})
