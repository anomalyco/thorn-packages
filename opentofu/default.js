if (thorn.platform !== "linux-amd64") throw new Error(`opentofu is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "opentofu",
  version,
  source: {
    url: `https://github.com/opentofu/opentofu/releases/download/v${version}/tofu_${version}_linux_amd64.tar.gz`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 tofu "$out/bin/tofu"
    mkdir -p "$out/share/licenses/opentofu"
    cp LICENSE "$out/share/licenses/opentofu/"
  `,
})
