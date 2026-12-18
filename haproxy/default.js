const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`haproxy is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
const openssl = thorn.import("openssl")
const zlib = thorn.import("zlib")
const lua = thorn.import("lua")
const pcre2 = thorn.import("pcre2")

const series = version.split(".").slice(0, 2).join(".")

export default thorn.build({
  name: "haproxy",
  version,
  source: {
    url: `https://www.haproxy.org/download/${series}/src/haproxy-${version}.tar.gz`,
  },
  requires: mac ? [openssl, zlib, lua, pcre2] : [libc, openssl, zlib, lua, pcre2],
  tools: mac ? [coreutils, make, openssl, zlib, lua, pcre2] : [gcc, make, coreutils, openssl, zlib, lua, pcre2],
  sysroot: !mac,
  env: { lua: lua.path(), openssl: openssl.path(), pcre2: pcre2.path(), zlib: zlib.path() },
  script: mac ? `
    make -j8 TARGET=osx USE_OPENSSL=1 USE_ZLIB=1 USE_PCRE2=1 USE_LUA=1 \
      SSL_INC="$openssl/include" SSL_LIB="$openssl/lib" \
      ZLIB_INC="$zlib/include" ZLIB_LIB="$zlib/lib" \
      PCRE2_INC="$pcre2/include" PCRE2_LIB="$pcre2/lib" \
      LUA_INC="$lua/include" LUA_LIB="$lua/lib" LUA_LIB_NAME=lua
    mkdir -p "$out/bin" "$out/share/licenses/haproxy"
    install -m755 haproxy "$out/bin/"
    cp LICENSE "$out/share/licenses/haproxy/"
  ` : `
    make -j8 TARGET=linux-glibc USE_OPENSSL=1 USE_ZLIB=1 USE_PCRE2=1 USE_LUA=1 \
      SSL_INC=/usr/include SSL_LIB=/usr/lib/x86_64-linux-gnu \
      ZLIB_INC=/usr/include ZLIB_LIB=/usr/lib/x86_64-linux-gnu \
      PCRE2_INC=/usr/include PCRE2_LIB=/usr/lib/x86_64-linux-gnu \
      LUA_INC="$lua/include" LUA_LIB="$lua/lib" LUA_LIB_NAME=lua \
      LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"
    mkdir -p "$out/bin" "$out/lib/runtime" "$out/share/licenses/haproxy"
    install -m755 haproxy "$out/bin/"
    cp -L /usr/lib/x86_64-linux-gnu/lib{ssl,crypto,crypt,z,pcre2-8,pcre2-posix}.so.* "$out/lib/runtime/"
    cp LICENSE "$out/share/licenses/haproxy/"
  `,
})
