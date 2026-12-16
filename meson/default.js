if (thorn.platform !== "linux-amd64") throw new Error(`meson is only available for linux-amd64, not ${thorn.platform}`)
const python = thorn.unpack({
  name: "cpython",
  version: "3.13.18",
  archives: [{
    url: "https://github.com/astral-sh/python-build-standalone/releases/download/20261215/cpython-3.13.18%2B20261215-x86_64-unknown-linux-gnu-install_only_stripped.tar.gz",
    sha256: "ff74eb4cbfedf13968cb04545b4626bbcd1c05bf976f7dbaa625cb5143ef44b7",
  }],
})

export default thorn.build({
  name: "meson",
  version: "1.12.1",
  source: {
    url: "https://files.pythonhosted.org/packages/f9/c9/8c9983f4f3d9c4e22fd76bcf8cd053e4472aefae45fd044669b6daa34b53/meson-1.12.1.tar.gz",
    sha256: "ab0a6ca09f8ef70c564c8241fb5a23957886a0b53fb58412b5e07eaf07dba743",
  },
  env: { python: python.path("bin/python3") },
  script: `
    mkdir -p "$out/bin" "$out/lib"
    cp -R meson.py mesonbuild "$out/lib/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$python" "$out/lib/meson.py" > "$out/bin/meson"
    chmod 755 "$out/bin/meson"
  `,
})
