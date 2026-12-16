if (thorn.platform !== "linux-amd64") throw new Error(`mongosh is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "mongosh",
  version: "2.14.4",
  source: {
    url: "https://downloads.mongodb.com/compass/mongosh-2.14.4-linux-x64.tgz",
    sha256: "1af802ab2bc0230487001d1920fd7ef36bce7088812958e24e84d2b42e36c81d",
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 bin/mongosh bin/mongosh_crypt_v1.so "$out/bin/"
    mkdir -p "$out/share/licenses/mongosh"
    cp LICENSE-crypt-library LICENSE-mongosh "$out/share/licenses/mongosh/"
  `,
})
