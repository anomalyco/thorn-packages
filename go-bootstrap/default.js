const version = thorn.version
if (thorn.platform !== "linux-amd64") throw new Error(`go-bootstrap only supports linux-amd64, not ${thorn.platform}`)

// Previous Go release used only to break the self-hosting cycle.
export default thorn.build({
  name: "go-bootstrap",
  version,
  source: {
    url: `https://dl.google.com/go/go${version}.linux-amd64.tar.gz`,
  },
  script: `
    mkdir -p "$out/share/licenses/go-bootstrap"
    cp -R bin lib pkg src VERSION go.env LICENSE "$out/"
    cp LICENSE "$out/share/licenses/go-bootstrap/"
  `,
})
