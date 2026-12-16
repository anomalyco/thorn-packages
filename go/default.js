const binary = thorn.import("go-bin")
const version = "1.27.5"
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported Go platform")

// Go is self-hosting. The previous release is used only to build the new one.
const seed = mac ? null : thorn.unpack({
  name: "go-seed",
  version: "1.26.11",
  platform: thorn.platform,
  archives: [{
    url: "https://dl.google.com/go/go1.26.11.linux-amd64.tar.gz",
    sha256: "9849f4e04ee35303714e34fbc3ac8ab44ea3e448a95aa182f91e3b9b79c710ec",
  }],
})

export default mac ? binary : thorn.build({
  name: "go",
  version,
  source: {
    url: "https://dl.google.com/go/go1.27.5.src.tar.gz",
    sha256: "72b8bac669666b1a72706f0703babf8936f316183afd4cdc479adb2a59b34779",
  },
  env: { GOROOT_BOOTSTRAP: seed.path(), GOTOOLCHAIN: "local", GOPROXY: "off", GOMAXPROCS: "8" },
  script: `
    cd src
    CGO_ENABLED=0 ./make.bash
    cd ..
    rm -rf pkg/obj
    cp -R bin lib pkg src VERSION go.env LICENSE "$out/"
  `,
})
