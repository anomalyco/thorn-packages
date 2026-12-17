if (thorn.platform !== "linux-amd64") throw new Error(`terragrunt builds from source only on linux-amd64, not ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "terragrunt",
  version,
  source: {
    url: `https://codeload.github.com/gruntwork-io/terragrunt/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/terragrunt"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X github.com/gruntwork-io/terragrunt/internal/version.Version=v${version}" -o "$out/bin/terragrunt" .
    cp LICENSE.txt "$out/share/licenses/terragrunt/"
  `,
})
