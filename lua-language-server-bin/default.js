if (thorn.platform !== "linux-amd64") throw new Error(`lua-language-server-bin is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

// Prebuilt because upstream's build compiles a Lua build tool with a
// platform-specific prebuilt luamake bootstrap and downloads third-party
// binaries during the build; Thorn's sandbox has no network and no vendoring
// layer for it.
export default thorn.build({
  name: "lua-language-server-bin",
  version,
  source: {
    url: `https://github.com/LuaLS/lua-language-server/releases/download/${version}/lua-language-server-${version}-linux-x64.tar.gz`,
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
