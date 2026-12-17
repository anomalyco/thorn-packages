const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`lazygit builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "lazygit",
  version,
  source: {
    url: `https://codeload.github.com/jesseduffield/lazygit/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin"
    go build -trimpath -buildvcs=false -ldflags="-X main.version=${version} -X main.buildSource=thorn" -o "$out/bin/lazygit" .
    mkdir -p "$out/share/licenses/lazygit"
    cp LICENSE "$out/share/licenses/lazygit/"
  `,
})
