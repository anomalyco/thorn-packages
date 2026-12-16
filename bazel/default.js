if (thorn.platform !== "linux-amd64") throw new Error(`bazel is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "bazel",
  version: "9.3.3",
  source: {
    url: "https://github.com/bazelbuild/bazel/releases/download/9.3.3/bazel-9.3.3-linux-x86_64",
    sha256: "24f30faa845410547a4fdeaa8d083e2eb9e95438b996ca76a0102ff8ef171334",
    file: "bazel",
  },
  script: `
    mkdir -p "$out/bin"
    cp bazel "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
