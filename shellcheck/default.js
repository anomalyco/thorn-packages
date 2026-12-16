export default thorn.build({
  name: "shellcheck",
  version: "0.12.0",
  source: {
    url: "https://github.com/koalaman/shellcheck/releases/download/v0.12.0/shellcheck-v0.12.0.linux.x86_64.tar.gz",
    sha256: "11b3672390576d2dc9d7172d52d51a90f917100b07e0f840a1a96bcc6bc9294e",
  },
  script: `
    mkdir -p "$out/bin"
    cp shellcheck "$out/bin/shellcheck"
    chmod 755 "$out/bin/shellcheck"
  `,
})
