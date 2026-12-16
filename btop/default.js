if (thorn.platform !== "linux-amd64") throw new Error(`btop is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "btop-debian",
  version: "1.2.13",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/btop/btop_1.2.13-1_amd64.deb", sha256: "6ad756f51510e01e095ea26c0b458ebc5e5df7c87e70965437d9ab2225587882", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libgcc-s1_12.2.0-14+deb12u1_amd64.deb", sha256: "3016e62cb4b7cd8038822870601f5ed131befe942774d0f745622cc77d8a88f7", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/libstdc++6_12.2.0-14+deb12u1_amd64.deb", sha256: "5cd3171216d4ab0fc911cfe9c35509bf2dd8f47761c43b7f6a4296701551a24d", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "btop",
  version: "1.2.13",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    cp "$pkg/bin/btop" "$out/bin/"
    chmod 755 "$out/bin/btop"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/btop"
  `,
})
