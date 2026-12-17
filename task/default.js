if (thorn.platform !== "linux-amd64") throw new Error(`task builds from source only on linux-amd64, not ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "task",
  version,
  source: {
    url: `https://codeload.github.com/go-task/task/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/task"
    go build -mod=mod -trimpath -buildvcs=false -o "$out/bin/task" ./cmd/task
    cp LICENSE "$out/share/licenses/task/"
  `,
})
