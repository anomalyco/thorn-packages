if (thorn.platform !== "linux-amd64") throw new Error(`ty is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "ty",
  version: "1.4.0",
  source: {
    url: "https://github.com/astral-sh/ty/releases/download/1.4.0/ty-x86_64-unknown-linux-musl.tar.gz",
    sha256: "80ec879076c2c97f33c19f22600ea3a60bc9bf631703beb4d17bfbb8fea7cb01",
  },
  script: `
    mkdir -p "$out/bin"
    cp ty "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
