if (thorn.platform !== "linux-amd64") throw new Error(`kubectx is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "kubectx",
  version,
  source: {
    url: `https://github.com/ahmetb/kubectx/releases/download/v${version}/kubectx_v${version}_linux_x86_64.tar.gz`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 kubectx "$out/bin/kubectx"
    mkdir -p "$out/share/licenses/kubectx"
    cp LICENSE "$out/share/licenses/kubectx/"
  `,
})
