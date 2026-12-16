const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported gh platform")

export default thorn.build({
  name: "gh",
  version: "2.107.0",
  source: mac ? {
    url: "https://github.com/cli/cli/releases/download/v2.107.0/gh_2.107.0_macOS_arm64.zip",
    sha256: "91e143fc21df77ec3130b7e68711f71075dd6aae330296f25fc8819a2f574fbe",
  } : {
    url: "https://github.com/cli/cli/releases/download/v2.107.0/gh_2.107.0_linux_amd64.tar.gz",
    sha256: "3ff57ee1d323cf8ccb836f8fa4e59b9490aec0ebf596478e90f2ddd796bbb270",
  },
  script: `
    mkdir -p "$out/bin"
    cp bin/gh "$out/bin/gh"
    chmod 755 "$out/bin/gh"
    mkdir -p "$out/share/licenses/gh"
    cp LICENSE "$out/share/licenses/gh/"
  `,
})
