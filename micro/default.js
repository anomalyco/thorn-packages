if (thorn.platform !== "linux-amd64") throw new Error(`micro is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "micro",
  version,
  source: {
    url: `https://github.com/micro-editor/micro/releases/download/v${version}/micro-${version}-linux64-static.tar.gz`,
  },
  tools: [coreutils],
  script: `
    install -Dm755 micro "$out/bin/micro"
    install -Dm644 micro.1 "$out/share/man/man1/micro.1"
    mkdir -p "$out/share/licenses/micro"
    cp LICENSE LICENSE-THIRD-PARTY "$out/share/licenses/micro/"
  `,
})
