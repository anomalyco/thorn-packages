if (thorn.platform !== "linux-amd64") throw new Error(`rsync is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "rsync-debian",
  version: "3.2.7",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/r/rsync/rsync_3.2.7-1+deb12u6_amd64.deb", sha256: "ce99de6b36cbb62dc614a73463e467f2c1ef509545a9a2b33cab19b50530b672", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/a/acl/libacl1_2.3.1-3_amd64.deb", sha256: "8be9df5795114bfe90e2be3d208ef47a5edd3fc7b3e20d387a597486d444e5e2", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/l/lz4/liblz4-1_1.9.4-1_amd64.deb", sha256: "64cde86cef1deaf828bd60297839b59710b5cd8dc50efd4f12643caaee9389d3", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/popt/libpopt0_1.19+dfsg-1_amd64.deb", sha256: "6f94b488255acd996254f775c77ff3956557c61f860a3c9caeaf65457554194f", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/o/openssl/libssl3_3.0.20-1~deb12u2_amd64.deb", sha256: "89be24b41bff568ee6e7caf5680a3d808e80315ed92e407056ce0fa7a5bda025", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/x/xxhash/libxxhash0_0.8.1-1_amd64.deb", sha256: "6c19a5d18c8350744581fbd25d5d29e2b7101053e25aafa4e1ffcc2b505b2f1c", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libz/libzstd/libzstd1_1.5.4+dfsg2-5_amd64.deb", sha256: "6315b5ac38b724a710fb96bf1042019398cb656718b1522279a5185ed39318fa", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/z/zlib/zlib1g_1.2.13.dfsg-1_amd64.deb", sha256: "d7dd1d1411fedf27f5e27650a6eff20ef294077b568f4c8c5e51466dc7c08ce4", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "rsync",
  version: "3.2.7",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    cp "$pkg/bin/rsync" "$out/bin/"
    chmod 755 "$out/bin/rsync"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/rsync"
  `,
})
