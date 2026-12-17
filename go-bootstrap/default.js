const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`go-bootstrap supports linux-amd64 and darwin-arm64, not ${thorn.platform}`)

// Previous Go release used only to break the self-hosting cycle.
export default thorn.build({
  name: "go-bootstrap",
  version,
  source: {
    url: `https://dl.google.com/go/go${version}.${mac ? "darwin-arm64" : "linux-amd64"}.tar.gz`,
  },
  script: `
    mkdir -p "$out/share/licenses/go-bootstrap"
    cp -R bin lib pkg src VERSION go.env LICENSE "$out/"
    cp LICENSE "$out/share/licenses/go-bootstrap/"
  `,
})
