if (thorn.platform !== "linux-amd64") throw new Error(`gcc builds from source only on linux-amd64: it self-hosts with the Debian x86-64 gcc-bootstrap seed and Linux libc; darwin-arm64 uses Apple's toolchain`)
// On macOS Thorn's runtime provides Apple's toolchain; GCC self-hosting here is Linux-only.
const bootstrap = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
const gmp = thorn.import("gmp")
const mpfr = thorn.import("mpfr")
const mpc = thorn.import("mpc")
const isl = thorn.import("isl")
const binutils = thorn.import("binutils")
const libc = thorn.import("libc")
// The shared C++ runtime (libstdc++, libgcc_s, libatomic) at run time is still
// the cxxruntime platform base; the driver links against its own copies in lib/lib64.
const cxxruntime = thorn.import("cxxruntime")

const version = thorn.version

export default thorn.build({
  name: "gcc",
  version,
  sysroot: true,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/gcc/gcc-${version}/gcc-${version}.tar.xz`,
  },
  requires: [libc, cxxruntime, gmp, mpfr, mpc, isl, binutils],
  tools: [bootstrap, make, coreutils],
  env: { gmp: gmp.path(), mpfr: mpfr.path(), mpc: mpc.path(), isl: isl.path(), binutils: binutils.path() },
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
    # gettext's linker probe in libstdc++'s configure misreads collect-ld and
    # would turn off libstdc++ symbol versioning.
    export acl_cv_prog_gnu_ld=yes
    export CFLAGS="-O1"
    export CXXFLAGS="-O1"
    export LDFLAGS="-L$deps/lib -Wl,--disable-new-dtags -Wl,-rpath,$deps/lib -Wl,-rpath,$out/lib/runtime"
    ../configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --libexecdir=/usr/lib \
      --enable-languages=c,c++ --disable-bootstrap --disable-multilib --disable-nls \
      --disable-libsanitizer --disable-libssp --disable-libquadmath --disable-libvtv \
      --disable-libgomp --disable-libitm --disable-libstdcxx-pch \
      --disable-werror --enable-symvers=gnu --with-gmp="$deps" --with-mpfr="$deps" --with-mpc="$deps" --with-isl="$deps"
    make -j12
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    ln -sf gcc "$out/bin/cc"
    # Clang picks the GCC installation that holds cc1 only if crtbegin.o sits
    # beside it, so link the target runtime files into that directory too.
    gccdir="$out/lib/gcc/x86_64-pc-linux-gnu/${version}"
    for f in "$out/lib/x86_64-linux-gnu/gcc/x86_64-pc-linux-gnu/${version}/"*; do
      name="$(basename "$f")"
      [ -e "$gccdir/$name" ] || ln -s "../../../x86_64-linux-gnu/gcc/x86_64-pc-linux-gnu/${version}/$name" "$gccdir/$name"
    done
    for f in "$out/lib/lib64/"*; do
      name="$(basename "$f")"
      [ -e "$gccdir/$name" ] || ln -s "../../../lib64/$name" "$gccdir/$name"
    done
    mkdir -p "$out/lib/runtime"
    for lib in 'libstdc++.so.6*' 'libgcc_s.so.1'; do
      file="$(find "$out" -name "$lib" -type f | head -1)"
      if [ -z "$file" ]; then echo "missing runtime library $lib"; find "$out" -name "$lib" | head; exit 1; fi
      cp -L "$file" "$out/lib/runtime/"
    done
    cp -L "$deps/lib/"*.so* "$out/lib/runtime/"
    cp -a "$binutils/bin/." "$out/bin/"
    cd ..
    mkdir -p "$out/share/licenses/gcc"
    cp COPYING3 COPYING3.LIB COPYING.RUNTIME COPYING "$out/share/licenses/gcc/"
    for dep in gmp mpfr mpc isl binutils; do
      case "$dep" in
        gmp) src="$gmp";; mpfr) src="$mpfr";; mpc) src="$mpc";; isl) src="$isl";; binutils) src="$binutils";;
      esac
      if [ -d "$src/share/licenses/$dep" ]; then mkdir -p "$out/share/licenses/gcc/deps"; cp -R "$src/share/licenses/$dep" "$out/share/licenses/gcc/deps/"; fi
    done
  `,
})
