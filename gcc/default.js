const bootstrap = thorn.import("gcc-bootstrap")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const gmp = thorn.import("gmp")
const mpfr = thorn.import("mpfr")
const mpc = thorn.import("mpc")
const isl = thorn.import("isl")
const libc = thorn.import("libc")

const version = thorn.version

export default thorn.build({
  name: "gcc",
  version,
  sysroot: true,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/gcc/gcc-${version}/gcc-${version}.tar.xz`,
  },
  requires: [libc, gmp, mpfr, mpc, isl],
  tools: [bootstrap, make, coreutils],
  env: { gmp: gmp.path(), mpfr: mpfr.path(), mpc: mpc.path(), isl: isl.path() },
  script: `
    deps="$PWD/deps"
    mkdir -p "$deps/include" "$deps/lib"
    for dep in "$gmp" "$mpfr" "$mpc" "$isl"; do
      cp -a "$dep/include/." "$deps/include/"
      cp -a "$dep/lib/x86_64-linux-gnu/"*.so* "$deps/lib/"
      chmod -R u+w "$deps"
    done
    mkdir build
    cd build
    export CPATH="$deps/include"
    export LDFLAGS="-L$deps/lib -Wl,--disable-new-dtags -Wl,-rpath,$deps/lib -Wl,-rpath,$out/lib/runtime"
    ../configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --libexecdir=/usr/lib \
      --enable-languages=c,c++ --disable-bootstrap --disable-multilib --disable-nls \
      --disable-libsanitizer --disable-libssp --disable-libquadmath --disable-libvtv \
      --disable-libgomp --disable-libatomic --disable-libitm --disable-libstdcxx-pch \
      --disable-werror --with-gmp="$deps" --with-mpfr="$deps" --with-mpc="$deps" --with-isl="$deps"
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/lib/runtime"
    libstdcxx="$(find "$out" -name 'libstdc++.so.6' -type f | head -1)"
    libgcc="$(find "$out" -name 'libgcc_s.so.1' -type f | head -1)"
    if [ -n "$libstdcxx" ]; then cp -L "$libstdcxx" "$out/lib/runtime/"; fi
    if [ -n "$libgcc" ]; then cp -L "$libgcc" "$out/lib/runtime/"; fi
    cp -L "$deps/lib/"*.so* "$out/lib/runtime/"
    mkdir -p "$out/share/licenses/gcc"
    cp COPYING3 COPYING3.LIB COPYING.RUNTIME COPYING "$out/share/licenses/gcc/"
    for dep in gmp mpfr mpc isl; do
      case "$dep" in
        gmp) src="$gmp";; mpfr) src="$mpfr";; mpc) src="$mpc";; isl) src="$isl";;
      esac
      if [ -d "$src/share/licenses/$dep" ]; then cp -R "$src/share/licenses/$dep" "$out/share/licenses/"; fi
    done
  `,
})
