if (thorn.platform !== "linux-amd64") throw new Error(`nats-server is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "nats-server",
  version: "2.15.4",
  source: {
    url: "https://github.com/nats-io/nats-server/releases/download/v2.15.4/nats-server-v2.15.4-linux-amd64.tar.gz",
    sha256: "f18e89a0646174fef4eae3ba9f6e8bec96f277657f089f1c2e6b51d3f37b9d85",
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 nats-server "$out/bin/"
    mkdir -p "$out/share/licenses/nats-server"
    cp LICENSE "$out/share/licenses/nats-server/"
  `,
})
