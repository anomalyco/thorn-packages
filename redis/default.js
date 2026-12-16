const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "redis",
  version: "7.2.17",
  source: {
    url: "https://download.redis.io/releases/redis-7.2.17.tar.gz",
    sha256: "07c679c013fd82513299733bddf91999bbbc830351ec9ea985a533b09a595d76",
  },
  tools: [gcc, make, coreutils],
  script: `
    make -j4 MALLOC=libc BUILD_TLS=no OPTIMIZATION=-O2
    mkdir -p "$out/bin"
    install -m755 src/redis-server src/redis-cli src/redis-benchmark "$out/bin/"
    mkdir -p "$out/share/licenses/redis"
    cp COPYING "$out/share/licenses/redis/"
  `,
})
