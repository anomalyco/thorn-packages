if (thorn.platform !== "linux-amd64") throw new Error(`pipx is only available for linux-amd64, not ${thorn.platform}`)
const python = thorn.import("python@3.13.18")

export default thorn.build({
  name: "pipx",
  version: "1.21.5",
  source: {
    url: "https://github.com/pypa/pipx/releases/download/1.21.5/pipx.pyz",
    sha256: "e9e7b6e179824caac1cc97210d357f1d65a4bb697d0c1d934bda3d0a418a1655",
    file: "pipx.pyz",
  },
  env: { python: python.path("bin/python3") },
  script: `
    mkdir -p "$out/bin" "$out/lib"
    cp pipx.pyz "$out/lib/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$python" "$out/lib/pipx.pyz" > "$out/bin/pipx"
    chmod 755 "$out/bin/pipx"
  `,
})
