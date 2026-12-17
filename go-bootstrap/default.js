if (thorn.platform !== "linux-amd64") throw new Error(`go-bootstrap only supports linux-amd64, not ${thorn.platform}`)

// Minimal previous Go release needed to break the self-hosting cycle.
export default thorn.unpack({
  name: "go-bootstrap",
  version: "1.26.11",
  archives: [{
    url: "https://dl.google.com/go/go1.26.11.linux-amd64.tar.gz",
    sha256: "9849f4e04ee35303714e34fbc3ac8ab44ea3e448a95aa182f91e3b9b79c710ec",
  }],
  platform: "linux-amd64",
})
