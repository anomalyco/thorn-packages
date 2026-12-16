const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported uv platform")

export default thorn.build({
  name: "uv",
  version: "0.13.16",
  source: mac ? {
    url: "https://github.com/astral-sh/uv/releases/download/0.13.16/uv-aarch64-apple-darwin.tar.gz",
    sha256: "6705a3fdf9d789910aeb02bcd0b5aa865c62e7a524c5ef997599f263d98ec94c",
  } : {
    url: "https://github.com/astral-sh/uv/releases/download/0.13.16/uv-x86_64-unknown-linux-musl.tar.gz",
    sha256: "c8fea3319e17287db480499fc84d24047001f5d556415e119101efefa16b1121",
  },
  script: `
    mkdir -p "$out/bin"
    cp uv uvx "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
