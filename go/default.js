const bootstrap = thorn.import("go-bin@{major}.{minor-1}")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`go builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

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
    mkdir -p "$out/share/licenses/go"
    cp LICENSE "$out/share/licenses/go/"
  `,
})
