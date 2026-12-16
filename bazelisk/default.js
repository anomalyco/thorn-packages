if (thorn.platform !== "linux-amd64") throw new Error(`bazelisk is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "bazelisk",
  version: "1.31.0",
  source: {
    url: "https://github.com/bazelbuild/bazelisk/releases/download/v1.31.0/bazelisk-linux-amd64",
    sha256: "37c6c243a5a0d2cb6a16a74012c108c47ae9eb5c0455251881e66e7f393a4ce1",
    file: "bazelisk",
  },
  script: `
    mkdir -p "$out/bin"
    cp bazelisk "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
