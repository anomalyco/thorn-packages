if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`nats-server is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "nats-server",
  version,
  source: {
    url: `https://codeload.github.com/nats-io/nats-server/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/nats-server"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X github.com/nats-io/nats-server/v2/server.Version=${version}" -o "$out/bin/nats-server" .
    cp LICENSE "$out/share/licenses/nats-server/"
  `,
})
