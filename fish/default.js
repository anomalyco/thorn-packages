if (thorn.platform !== "linux-amd64") throw new Error(`fish is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "fish-debian",
  version: "3.6.0",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/f/fish/fish_3.6.0-3.1+deb12u1_amd64.deb", sha256: "ffe12d263ef84a49554205e7c6607d81bc4f78f350194aab303a9a7a7888bbab", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/f/fish/fish-common_3.6.0-3.1+deb12u1_all.deb", sha256: "7386d9ae1851784c9ab3818f18389dbe33f4961f48617393509e2cc99ac6b6e1", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/pcre2/libpcre2-32-0_10.42-1_amd64.deb", sha256: "cadd2941b89f3f80dd739df457f96cd7a77f364d878b5c2c354130208bd60c31", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libstdc++6_12.2.0-14+deb12u1_amd64.deb", sha256: "5cd3171216d4ab0fc911cfe9c35509bf2dd8f47761c43b7f6a4296701551a24d", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libtinfo6_6.4-4_amd64.deb", sha256: "072d908f38f51090ca28ca5afa3b46b2957dc61fe35094c0b851426859a49a51", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libgcc-s1_12.2.0-14+deb12u1_amd64.deb", sha256: "3016e62cb4b7cd8038822870601f5ed131befe942774d0f745622cc77d8a88f7", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "fish",
  version: "3.6.0",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    mkdir -p "$out/etc/fish"
    for command in fish fish_indent fish_key_reader; do
      cp "$pkg/bin/$command" "$out/bin/"
      chmod 755 "$out/bin/$command"
      patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/$command"
    done
  `,
})
