if (thorn.platform !== "linux-amd64") throw new Error(`shfmt builds from source only on linux-amd64, not ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "shfmt",
  version,
  source: {
    url: `https://codeload.github.com/mvdan/sh/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/shfmt"
    go build -mod=mod -trimpath -buildvcs=false -o "$out/bin/shfmt" ./cmd/shfmt
    cp LICENSE "$out/share/licenses/shfmt/"
  `,
})
