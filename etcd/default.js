if (thorn.platform !== "linux-amd64") throw new Error(`etcd is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "etcd",
  version,
  source: {
    url: `https://github.com/etcd-io/etcd/releases/download/v${version}/etcd-v${version}-linux-amd64.tar.gz`,
    checksums: `https://github.com/etcd-io/etcd/releases/download/v${version}/SHA256SUMS`,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 etcd etcdctl etcdutl "$out/bin/"
  `,
})
