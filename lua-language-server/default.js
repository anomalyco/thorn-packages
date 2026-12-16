if (thorn.platform !== "linux-amd64") throw new Error(`lua-language-server is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "lua-language-server",
  version: "3.19.4",
  source: {
    url: "https://github.com/LuaLS/lua-language-server/releases/download/3.19.4/lua-language-server-3.19.4-linux-x64.tar.gz",
    sha256: "a43117ea088ff99c5b312e57c2d491d5fe4d31c9014550778d95aee1e356a558",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    cp -R bin locale meta script main.lua debugger.lua changelog.md "$out/"
    sed -i '/^ROOT  *=/a local cache = (os.getenv("XDG_CACHE_HOME") or (os.getenv("HOME") .. "/.cache")) .. "/lua-language-server"' "$out/main.lua"
    sed -i 's/ROOT:string() \\.\\. /cache .. /' "$out/main.lua"
    sed -i 's/fs.path(METAPATH) \\/ "spell/ROOT \\/ "meta" \\/ "spell/' "$out/script/provider/spell.lua"
    chmod 755 "$out/bin/lua-language-server"
    mkdir -p "$out/share/licenses/lua-language-server"
    cp LICENSE "$out/share/licenses/lua-language-server/"
  `,
})
