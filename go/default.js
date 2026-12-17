const bootstrap = thorn.import("go-bootstrap@1.26.11")
const version = thorn.version
if (thorn.platform !== "linux-amd64") throw new Error(`go builds from source only on linux-amd64; use go-bin on ${thorn.platform}`)

export default thorn.build({
  name: "go",
  version,
  source: {
    url: `https://dl.google.com/go/go${version}.src.tar.gz`,
  },
  env: { GOROOT_BOOTSTRAP: bootstrap.path(), GOTOOLCHAIN: "local", GOPROXY: "off", GOMAXPROCS: "8" },
  script: `
    cd src
    CGO_ENABLED=0 ./make.bash
    cd ..
    rm -rf pkg/obj
    cp -R bin lib pkg src VERSION go.env LICENSE "$out/"
  `,
})
