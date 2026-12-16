if (thorn.platform !== "linux-amd64") throw new Error(`tar-bin is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "tar-debian",
  version: "1.34",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/t/tar/tar_1.34+dfsg-1.2+deb12u1_amd64.deb", sha256: "24fb92e98c2969171f81a8b589263d705f6b1670f95d121cd74c810d4605acc3", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/a/acl/libacl1_2.3.1-3_amd64.deb", sha256: "8be9df5795114bfe90e2be3d208ef47a5edd3fc7b3e20d387a597486d444e5e2", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libs/libselinux/libselinux1_3.4-1+b6_amd64.deb", sha256: "2b07f5287b9105f40158b56e4d70cc1652dac56a408f3507b4ab3d061eed425f", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/pcre2/libpcre2-8-0_10.42-1_amd64.deb", sha256: "030db54f4d76cdfe2bf0e8eb5f9efea0233ab3c7aa942d672c7b63b52dbaf935", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "tar-bin",
  version: "1.34",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    cp "$pkg/bin/tar" "$out/bin/"
    chmod 755 "$out/bin/tar"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/tar"
  `,
})
