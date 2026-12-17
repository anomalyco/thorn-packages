const version = thorn.version

export default thorn.build({
  name: "packaging",
  version,
  source: {
    url: `https://files.pythonhosted.org/packages/source/p/packaging/packaging-${version}.tar.gz`,
  },
  script: `
    mkdir -p "$out/lib" "$out/share/licenses/packaging"
    cp -R src/packaging "$out/lib/"
    for license in LICENSE* COPYING*; do
      if [ -f "$license" ]; then cp "$license" "$out/share/licenses/packaging/"; fi
    done
  `,
})
