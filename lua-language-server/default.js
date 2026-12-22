const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const ninja = thorn.import("ninja")
const coreutils = thorn.import("coreutils")

const version = thorn.version

export default thorn.build({
  name: "lua-language-server",
  version,
  source: {
    url: `https://github.com/LuaLS/lua-language-server/releases/download/${version}/lua-language-server-${version}-submodules.zip`,
    strip: 0,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [ninja, coreutils] : [thorn.import("gcc"), ninja, coreutils, thorn.import("patchelf")],
  script: mac ? `
    (cd 3rd/luamake && ninja -f compile/ninja/macos.ninja -j "$THORN_CORES" notest)
    ./3rd/luamake/luamake -notest -platform darwin-arm64
    mkdir -p "$out"
    cp -R bin locale meta script main.lua debugger.lua changelog.md "$out/"
    sed -i '/^ROOT  *=/a local cache = (os.getenv("XDG_CACHE_HOME") or (os.getenv("HOME") .. "/.cache")) .. "/lua-language-server"' "$out/main.lua"
    sed -i 's/ROOT:string() \\.\\. /cache .. /' "$out/main.lua"
    sed -i 's/fs.path(METAPATH) \\/ "spell/ROOT \\/ "meta" \\/ "spell/' "$out/script/provider/spell.lua"
    chmod 755 "$out/bin/lua-language-server"
    mkdir -p "$out/share/licenses/lua-language-server"
    cp LICENSE "$out/share/licenses/lua-language-server/"
  ` : `
    (cd 3rd/luamake && ninja -f compile/ninja/linux.ninja -j "$THORN_CORES" notest)
    ./3rd/luamake/luamake -notest -platform linux-x64
    mkdir -p "$out"
    cp -R bin locale meta script main.lua debugger.lua changelog.md "$out/"
    sed -i '/^ROOT  *=/a local cache = (os.getenv("XDG_CACHE_HOME") or (os.getenv("HOME") .. "/.cache")) .. "/lua-language-server"' "$out/main.lua"
    sed -i 's/ROOT:string() \\.\\. /cache .. /' "$out/main.lua"
    sed -i 's/fs.path(METAPATH) \\/ "spell/ROOT \\/ "meta" \\/ "spell/' "$out/script/provider/spell.lua"
    chmod 755 "$out/bin/lua-language-server"
    if [ -e /usr/lib/x86_64-linux-gnu/libstdc++.so.6 ]; then
      mkdir -p "$out/lib"
      cp -L /usr/lib/x86_64-linux-gnu/lib{stdc++,gcc_s}.so.* "$out/lib/"
      patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/lua-language-server"
    fi
    mkdir -p "$out/share/licenses/lua-language-server"
    cp LICENSE "$out/share/licenses/lua-language-server/"
  `,
})
