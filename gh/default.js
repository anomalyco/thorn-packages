export default thorn.build({
  name: "gh",
  version: "2.107.0",
  source: {
    url: "https://github.com/cli/cli/releases/download/v2.107.0/gh_2.107.0_linux_amd64.tar.gz",
    sha256: "3ff57ee1d323cf8ccb836f8fa4e59b9490aec0ebf596478e90f2ddd796bbb270",
  },
  script: `
    mkdir -p "$out/bin"
    cp bin/gh "$out/bin/gh"
    chmod 755 "$out/bin/gh"
  `,
})
