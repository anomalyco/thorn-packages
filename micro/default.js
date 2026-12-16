if (thorn.platform !== "linux-amd64") throw new Error(`micro is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "micro",
  version: "2.0.15",
  source: {
    url: "https://github.com/micro-editor/micro/releases/download/v2.0.15/micro-2.0.15-linux64-static.tar.gz",
    sha256: "267d238eac1e26ed053d13d4d48bd421b87f9eb538b604f0b2f74a85598b6cc2",
  },
  tools: [coreutils],
  script: `
    install -Dm755 micro "$out/bin/micro"
    install -Dm644 micro.1 "$out/share/man/man1/micro.1"
    mkdir -p "$out/share/licenses/micro"
    cp LICENSE LICENSE-THIRD-PARTY "$out/share/licenses/micro/"
  `,
})
