const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported shellcheck platform")

export default thorn.build({
  name: "shellcheck",
  version: "0.12.0",
  source: mac ? {
    url: "https://github.com/koalaman/shellcheck/releases/download/v0.12.0/shellcheck-v0.12.0.darwin.aarch64.tar.gz",
    sha256: "c014f7e5f766d68c9ce6f2cd322f8c2b7e531dc7ad7f008b30ec76b6d606a307",
  } : {
    url: "https://github.com/koalaman/shellcheck/releases/download/v0.12.0/shellcheck-v0.12.0.linux.x86_64.tar.gz",
    sha256: "11b3672390576d2dc9d7172d52d51a90f917100b07e0f840a1a96bcc6bc9294e",
  },
  script: `
    mkdir -p "$out/bin"
    cp shellcheck "$out/bin/shellcheck"
    chmod 755 "$out/bin/shellcheck"
    mkdir -p "$out/share/licenses/shellcheck"
    cp LICENSE.txt "$out/share/licenses/shellcheck/"
  `,
})
