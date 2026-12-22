const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`blood-bin supports linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const libc = thorn.import("libc", { platform: "linux-amd64" })

// Upstream's release archive, used only as the seed that blood compiles itself with.
// Release assets need private GitHub access: THORN_GITHUB_REPO=anomalyco/blood-private and gh.
const release = `https://github.com/anomalyco/blood-private/releases/download/v${version}`

export default thorn.build({
  name: "blood-bin",
  version,
  requires: mac ? [] : [libc],
  source: {
    url: `${release}/blood-${version}-${mac ? "macos-arm64" : "linux-x86_64"}.tar.gz`,
    checksums: `${release}/SHA256SUMS.txt`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin" "$out/lib/blood" "$out/share/licenses/blood-bin"
    for f in blood blood-dev std-store share README.md THIRD-PARTY-NOTICES.md; do
      if [ -e "$f" ]; then cp -R "$f" "$out/lib/blood/"; fi
    done
    test -x "$out/lib/blood/blood"
    test -s "$out/lib/blood/std-store/sysroot.k2"
    cp LICENSE "$out/share/licenses/blood-bin/"
    if [ -f UNICODE-LICENSE.txt ]; then cp UNICODE-LICENSE.txt "$out/share/licenses/blood-bin/"; fi
    ln -s ../lib/blood/blood "$out/bin/blood"
  `,
})