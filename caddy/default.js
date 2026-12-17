const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`caddy builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "caddy",
  version,
  source: {
    url: `https://codeload.github.com/caddyserver/caddy/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/caddy"
    go build -trimpath -buildvcs=false -ldflags="-X github.com/caddyserver/caddy/v2.CustomVersion=v${version}" -o "$out/bin/caddy" ./cmd/caddy
    cp LICENSE "$out/share/licenses/caddy/"
  `,
})
