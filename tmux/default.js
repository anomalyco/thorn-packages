if (thorn.platform !== "linux-amd64") throw new Error(`tmux is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "tmux-debian",
  version: "3.3a",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/t/tmux/tmux_3.3a-3_amd64.deb", sha256: "6bd1558face5e145d66d72c9557cbc7ff5ad66701e94dcd568e6daf081269018", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libe/libevent/libevent-core-2.1-7_2.1.12-stable-8_amd64.deb", sha256: "4cebf4a24fb222ddbc5569df9960c5ff2da8b7ed71a02e13c79a59dcaf3b518a", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libtinfo6_6.4-4_amd64.deb", sha256: "072d908f38f51090ca28ca5afa3b46b2957dc61fe35094c0b851426859a49a51", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libu/libutempter/libutempter0_1.2.1-3_amd64.deb", sha256: "e2bf3c7fb0ebd7d7966166d98320767adcd35a6d1eabc32220d8219c9efb1c0f", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "tmux",
  version: "3.3a",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    cp "$pkg/bin/tmux" "$out/bin/"
    chmod 755 "$out/bin/tmux"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/tmux"
  `,
})
