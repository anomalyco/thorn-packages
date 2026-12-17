if (thorn.platform !== "linux-amd64") throw new Error(`helix-bin is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")
const cxxruntime = thorn.import("cxxruntime")
const version = thorn.version

export default thorn.build({
  name: "helix-bin",
  version,
  source: {
    url: `https://github.com/helix-editor/helix/releases/download/${version}/helix-${version}-x86_64-linux.tar.xz`,
  },
  tools: [coreutils, patchelf, cxxruntime],
  script: `
    install -Dm755 hx "$out/bin/hx"
    cp -R runtime "$out/bin/"
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/{libgcc_s.so.1,libstdc++.so.6} "$out/lib/"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib' "$out/bin/hx"
    mkdir -p "$out/share/licenses/helix-bin"
    cp LICENSE "$out/share/licenses/helix-bin/"
  `,
})
