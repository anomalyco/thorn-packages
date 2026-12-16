const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported scc-bin platform")

export default thorn.build({
  name: "scc-bin",
  version: "4.1.0",
  source: mac ? {
    url: "https://github.com/boyter/scc/releases/download/v4.1.0/scc_Darwin_arm64.tar.gz",
    sha256: "7201c7aa4aace058d43308462cba72adb18f6094c08c0741727455976d0a0747",
    strip: 0,
  } : {
    url: "https://github.com/boyter/scc/releases/download/v4.1.0/scc_Linux_x86_64.tar.gz",
    sha256: "c7328436d3027f4357d3d7853f7dc3ac2bbcb4ca08f1adad91a27c593884079b",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp scc "$out/bin/scc"
    chmod 755 "$out/bin/scc"
    mkdir -p "$out/share/licenses/scc-bin"
    cp LICENSE "$out/share/licenses/scc-bin/"
  `,
})
