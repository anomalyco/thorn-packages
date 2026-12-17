if (thorn.platform !== "linux-amd64") throw new Error(`mongosh is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "mongosh",
  version,
  source: {
    url: `https://downloads.mongodb.com/compass/mongosh-${version}-linux-x64.tgz`,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 bin/mongosh bin/mongosh_crypt_v1.so "$out/bin/"
    mkdir -p "$out/share/licenses/mongosh"
    cp LICENSE-crypt-library LICENSE-mongosh "$out/share/licenses/mongosh/"
  `,
})
