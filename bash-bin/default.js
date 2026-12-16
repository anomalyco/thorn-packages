if (thorn.platform !== "linux-amd64") throw new Error(`bash-bin is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "bash-debian",
  version: "5.2.15",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/bash/bash_5.2.15-2+b13_amd64.deb", sha256: "82130bb6a560cd2a7234d8018baf73f188f5dd56413d5aa0accc987b2197a6a1", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libtinfo6_6.4-4_amd64.deb", sha256: "072d908f38f51090ca28ca5afa3b46b2957dc61fe35094c0b851426859a49a51", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "bash-bin",
  version: "5.2.15",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    for command in bash clear_console; do
      cp "$pkg/bin/$command" "$out/bin/"
      chmod 755 "$out/bin/$command"
      patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/$command"
    done
    ln -s bash "$out/bin/rbash"
  `,
})
