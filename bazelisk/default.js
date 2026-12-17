if (thorn.platform !== "linux-amd64") throw new Error(`bazelisk is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "bazelisk",
  version,
  source: {
    url: `https://github.com/bazelbuild/bazelisk/releases/download/v${version}/bazelisk-linux-amd64`,
    file: "bazelisk",
  },
  script: `
    mkdir -p "$out/bin"
    cp bazelisk "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
