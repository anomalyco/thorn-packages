const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`shellcheck-bin is not available for ${thorn.platform}`)
const version = thorn.version
const target = mac ? "darwin.aarch64" : "linux.x86_64"

// Prebuilt because ShellCheck is Haskell and Thorn has no GHC/cabal bootstrap
// or Hackage vendoring layer to compile it from source offline.
export default thorn.build({
  name: "shellcheck-bin",
  version,
  source: {
    url: `https://github.com/koalaman/shellcheck/releases/download/v${version}/shellcheck-v${version}.${target}.tar.gz`,
  },
  script: `
    mkdir -p "$out/bin"
    cp shellcheck "$out/bin/shellcheck"
    chmod 755 "$out/bin/shellcheck"
    mkdir -p "$out/share/licenses/shellcheck"
    cp LICENSE.txt "$out/share/licenses/shellcheck/"
  `,
})
