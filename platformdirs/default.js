const version = thorn.version

export default thorn.build({
  name: "platformdirs",
  version,
  source: {
    url: `https://files.pythonhosted.org/packages/source/p/platformdirs/platformdirs-${version}.tar.gz`,
  },
  script: `
    mkdir -p "$out/lib" "$out/share/licenses/platformdirs"
    cp -R src/platformdirs "$out/lib/"
    for license in LICENSE* COPYING*; do
      if [ -f "$license" ]; then cp "$license" "$out/share/licenses/platformdirs/"; fi
    done
  `,
})
