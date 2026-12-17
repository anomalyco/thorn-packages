if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`litestream is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "litestream",
  version,
  source: {
    url: `https://codeload.github.com/benbjohnson/litestream/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/litestream"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X main.Version=${version}" -o "$out/bin/litestream" ./cmd/litestream
    cp LICENSE "$out/share/licenses/litestream/"
  `,
})
