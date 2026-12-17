const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`lazygit builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const source = {
  url: `https://codeload.github.com/jesseduffield/lazygit/tar.gz/refs/tags/v${version}`,
}

// Fetch Go modules with network access; the build step uses them offline.
const deps = thorn.build({
  name: "lazygit-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOTOOLCHAIN: "local", GOMAXPROCS: "6" },
  script: `GOMODCACHE="$out" GOFLAGS=-modcacherw go mod download`,
})

export default thorn.build({
  name: "lazygit",
  version,
  source,
  tools: [go],
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    mkdir -p "$out/bin"
    GOMODCACHE="$DEPS" GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local go build -trimpath -buildvcs=false -ldflags="-X main.version=${version} -X main.buildSource=thorn" -o "$out/bin/lazygit" .
    mkdir -p "$out/share/licenses/lazygit"
    cp LICENSE "$out/share/licenses/lazygit/"
  `,
})
