if (thorn.platform !== "linux-amd64") throw new Error(`scc builds from source only on linux-amd64; use scc-bin on ${thorn.platform}`)
const go = thorn.import("go")

export default thorn.build({
  name: "scc",
  version: "4.1.0",
  source: {
    url: "https://codeload.github.com/boyter/scc/tar.gz/refs/tags/v4.1.0",
    sha256: "4f3cf36010c542b10d5582afb91c668b26889160b184deee21b4319347030a7c",
  },
  tools: [go],
  env: { CGO_ENABLED: "0", GOPROXY: "off", GOTOOLCHAIN: "local", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin"
    go build -mod=vendor -trimpath -buildvcs=false -o "$out/bin/scc" .
    mkdir -p "$out/share/licenses/scc"
    cp LICENSE "$out/share/licenses/scc/"
  `,
})
