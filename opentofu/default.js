if (thorn.platform !== "linux-amd64") throw new Error(`opentofu is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "opentofu",
  version: "1.13.11",
  source: {
    url: "https://github.com/opentofu/opentofu/releases/download/v1.13.11/tofu_1.13.11_linux_amd64.tar.gz",
    sha256: "a1a6709a90d0e83a8ad8108df9a1aeec7e9d33127670e5a4ccbe244125a79e44",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 tofu "$out/bin/tofu"
    mkdir -p "$out/share/licenses/opentofu"
    cp LICENSE "$out/share/licenses/opentofu/"
  `,
})
