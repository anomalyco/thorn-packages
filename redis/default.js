const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

export default thorn.build({
  name: "redis",
  version,
  source: {
    url: `https://download.redis.io/releases/redis-${version}.tar.gz`,
  },
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), make, coreutils],
  script: `
    make -j4 MALLOC=libc BUILD_TLS=no OPTIMIZATION=-O2
    mkdir -p "$out/bin"
    install -m755 src/redis-server src/redis-cli src/redis-benchmark "$out/bin/"
    mkdir -p "$out/share/licenses/redis"
    cp COPYING "$out/share/licenses/redis/"
  `,
})
