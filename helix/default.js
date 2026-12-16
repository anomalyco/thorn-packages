if (thorn.platform !== "linux-amd64") throw new Error(`helix is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")
const cxxruntime = thorn.import("cxxruntime")

export default thorn.build({
  name: "helix",
  version: "25.07.1",
  source: {
    url: "https://github.com/helix-editor/helix/releases/download/25.07.1/helix-25.07.1-x86_64-linux.tar.xz",
    sha256: "3f08e63ecd388fff657ad39722f88bb03dcf326f1f2da2700d99e1dc40ab2e8b",
  },
  tools: [coreutils, patchelf, cxxruntime],
  script: `
    install -Dm755 hx "$out/bin/hx"
    cp -R runtime "$out/bin/"
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/{libgcc_s.so.1,libstdc++.so.6} "$out/lib/"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib' "$out/bin/hx"
    mkdir -p "$out/share/licenses/helix"
    cp LICENSE "$out/share/licenses/helix/"
  `,
})
