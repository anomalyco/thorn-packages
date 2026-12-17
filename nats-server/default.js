if (thorn.platform !== "linux-amd64") throw new Error(`nats-server is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "nats-server",
  version,
  source: {
    url: `https://github.com/nats-io/nats-server/releases/download/v${version}/nats-server-v${version}-linux-amd64.tar.gz`,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 nats-server "$out/bin/"
    mkdir -p "$out/share/licenses/nats-server"
    cp LICENSE "$out/share/licenses/nats-server/"
  `,
})
