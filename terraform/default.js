if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`terraform is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "terraform",
  version,
  source: {
    url: `https://codeload.github.com/hashicorp/terraform/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/terraform"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X github.com/hashicorp/terraform/version.dev=no" -o "$out/bin/terraform" .
    cp LICENSE "$out/share/licenses/terraform/"
  `,
})
