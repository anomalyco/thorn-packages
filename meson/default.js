// Meson runs on Thorn's source-built python package, which is currently Linux-only.
if (thorn.platform !== "linux-amd64") throw new Error(`meson is only available for linux-amd64, not ${thorn.platform}`)
const python = thorn.import("python@3.13.18")

const version = thorn.version

export default thorn.build({
  name: "meson",
  version,
  source: {
    url: `https://github.com/mesonbuild/meson/releases/download/${version}/meson-${version}.tar.gz`,
  },
  env: { python: python.path("bin/python3") },
  script: `
    mkdir -p "$out/bin" "$out/lib"
    cp -R meson.py mesonbuild "$out/lib/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$python" "$out/lib/meson.py" > "$out/bin/meson"
    chmod 755 "$out/bin/meson"
    mkdir -p "$out/share/licenses/meson"
    cp COPYING "$out/share/licenses/meson/"
  `,
})
