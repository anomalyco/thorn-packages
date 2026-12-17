const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`etcd builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "etcd",
  version,
  source: {
    url: `https://codeload.github.com/etcd-io/etcd/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/etcd"
    ldflags="-X go.etcd.io/etcd/api/v3/version.GitSHA=v${version}"
    (cd server && go build -trimpath -buildvcs=false -ldflags="$ldflags" -o "$out/bin/etcd" .)
    (cd etcdutl && go build -trimpath -buildvcs=false -ldflags="$ldflags" -o "$out/bin/etcdutl" .)
    (cd etcdctl && go build -trimpath -buildvcs=false -ldflags="$ldflags" -o "$out/bin/etcdctl" .)
    cp LICENSE "$out/share/licenses/etcd/"
  `,
})
