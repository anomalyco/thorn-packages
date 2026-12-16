const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported dust-bin platform")

export default thorn.build({
  name: "dust-bin",
  version: "1.2.8",
  source: mac ? {
    url: "https://github.com/bootandy/dust/releases/download/v1.2.8/dust-v1.2.8-aarch64-apple-darwin.tar.gz",
    sha256: "829b1223d968ec84b7e0f2374971f77a9b7443d99a7dfbbaa68bc374a0fe8a93",
  } : {
    url: "https://github.com/bootandy/dust/releases/download/v1.2.8/dust-v1.2.8-x86_64-unknown-linux-musl.tar.gz",
    sha256: "4480bb9a3936f23cd9a1d5681618821f7f431ae47af0794be99f2baa5a88a60f",
  },
  script: `
    mkdir -p "$out/bin"
    cp dust "$out/bin/dust"
    chmod 755 "$out/bin/dust"
    mkdir -p "$out/share/licenses/dust-bin"
    cp LICENSE "$out/share/licenses/dust-bin/"
  `,
})
