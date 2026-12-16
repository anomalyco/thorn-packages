if (thorn.platform !== "linux-amd64") throw new Error(`kubectx is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "kubectx",
  version: "0.11.0",
  source: {
    url: "https://github.com/ahmetb/kubectx/releases/download/v0.11.0/kubectx_v0.11.0_linux_x86_64.tar.gz",
    sha256: "08e031c54fbffb3f100e904e4eae94bba2730fedf4869921fda79e4d7a8f5d4c",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 kubectx "$out/bin/kubectx"
    mkdir -p "$out/share/licenses/kubectx"
    cp LICENSE "$out/share/licenses/kubectx/"
  `,
})
