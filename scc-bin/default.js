const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported scc-bin platform")

export default thorn.build({
  name: "scc-bin",
  version,
  source: {
    url: `https://github.com/boyter/scc/releases/download/v${version}/scc_${mac ? "Darwin_arm64" : "Linux_x86_64"}.tar.gz`,
    checksums: `https://github.com/boyter/scc/releases/download/v${version}/checksums.txt`,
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
