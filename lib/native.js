// Linux builder: copy the requested libraries and their declared ELF dependencies
// from the exact SDK used to link. libc and its loader remain a host requirement.
export default function native({ libraries, script, ...recipe }) {
  return thorn.build({
    ...recipe,
    tools: ["sdk"],
    script: `
      mkdir -p "$out/lib/runtime"
      bundle() {
        local soname=$1 dep
        case "$soname" in
          libc.so.*|libm.so.*|libpthread.so.*|libdl.so.*|librt.so.*|ld-linux-*|libresolv.so.*) return ;;
        esac
        if test -f "$out/lib/runtime/$soname"; then return; fi
        cp -L "/usr/lib/$soname" "$out/lib/runtime/$soname"
        for dep in $(readelf -d "$out/lib/runtime/$soname" | awk -F'[][]' '/NEEDED/{print $2}'); do
          bundle "$dep"
        done
      }
      for name in ${libraries.join(" ")}; do bundle "$name"; done
      export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"
      ${script}
    `,
  })
}
