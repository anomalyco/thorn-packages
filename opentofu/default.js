if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`opentofu is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "opentofu",
  version,
  source: {
    url: `https://codeload.github.com/opentofu/opentofu/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/opentofu"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X github.com/opentofu/opentofu/version.dev=no" -o "$out/bin/tofu" ./cmd/tofu
    cp LICENSE "$out/share/licenses/opentofu/"
  `,
})
