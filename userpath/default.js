const version = thorn.version

export default thorn.build({
  name: "userpath",
  version,
  source: {
    url: `https://files.pythonhosted.org/packages/source/u/userpath/userpath-${version}.tar.gz`,
  },
  script: `
    mkdir -p "$out/lib" "$out/share/licenses/userpath"
    cp -R userpath "$out/lib/"
    for license in LICENSE* COPYING*; do
      if [ -f "$license" ]; then cp "$license" "$out/share/licenses/userpath/"; fi
    done
  `,
})
