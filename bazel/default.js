if (thorn.platform !== "linux-amd64") throw new Error(`bazel is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "bazel",
  version,
  source: {
    url: `https://github.com/bazelbuild/bazel/releases/download/${version}/bazel-${version}-linux-x86_64`,
    file: "bazel",
  },
  script: `
    mkdir -p "$out/bin"
    cp bazel "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
