const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// Blood compiles itself. Each release's own build uses the previous release as its seed
// (.github/release/seed.json at the tag), so import that upstream archive.
const seed = thorn.import("blood-bin@{major}.{minor}.{patch-1}")

// The tagged source needs private GitHub access: THORN_GITHUB_REPO=anomalyco/blood-private and gh.
// On darwin-arm64 the seed needs Apple's clang inside the build sandbox, which needs
// a Thorn whose Casket grants the Command Line Tools.
export default thorn.build({
  name: "blood",
  version,
  source: { url: `https://github.com/anomalyco/blood-private/archive/refs/tags/v${version}.tar.gz` },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [seed] : [seed, thorn.import("clang-bootstrap"), thorn.import("coreutils")],
  script: `
    export BLOOD_JOBS="$THORN_CORES" B2_JOBS="$THORN_CORES"
    work=$(mktemp -d)
    mkdir -p "$out/bin" "$out/lib/blood" "$out/share/licenses/blood"
    # Only the compiler's bootstrap closure (std, compiler and its pkg dependencies).
    sh tools/stage-bootstrap-ws.sh "$work/ws" "$PWD"
    (cd "$work/ws" && blood --db "$work/db" build blood.drive.main -o "$out/lib/blood/blood")
    "$out/lib/blood/blood" --version | grep '^blood ${version} '
    "$out/lib/blood/blood" build --std-store "$out/lib/blood/std-store"
    test -s "$out/lib/blood/std-store/sysroot.k2"
    cp README.md THIRD-PARTY-NOTICES.md "$out/lib/blood/"
    cp LICENSE UNICODE-LICENSE.txt "$out/share/licenses/blood/"
    ln -s ../lib/blood/blood "$out/bin/blood"
  `,
})