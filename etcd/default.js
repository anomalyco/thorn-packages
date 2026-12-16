if (thorn.platform !== "linux-amd64") throw new Error(`etcd is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "etcd",
  version: "3.7.5",
  source: {
    url: "https://github.com/etcd-io/etcd/releases/download/v3.7.5/etcd-v3.7.5-linux-amd64.tar.gz",
    sha256: "c94423a71b2fd7ce4f291968ae7d7bc76194ee16b99d2d8a83001f25f64712b4",
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 etcd etcdctl etcdutl "$out/bin/"
  `,
})
