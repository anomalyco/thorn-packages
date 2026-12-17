const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`gh-bin is not available for ${thorn.platform}`)

export default thorn.build({
  name: "gh-bin",
  version,
  source: mac ? {
    url: `https://github.com/cli/cli/releases/download/v${version}/gh_${version}_macOS_arm64.zip`,
  } : {
    url: `https://github.com/cli/cli/releases/download/v${version}/gh_${version}_linux_amd64.tar.gz`,
  },
  script: `
    mkdir -p "$out/bin"
    cp bin/gh "$out/bin/gh"
    chmod 755 "$out/bin/gh"
    mkdir -p "$out/share/licenses/gh-bin"
    cp LICENSE "$out/share/licenses/gh-bin/"
  `,
})
