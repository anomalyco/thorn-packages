const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ninja is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gxx = thorn.import("gxx-bootstrap@12.2.0-14+deb12u1", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })

export default thorn.build({
  name: "ninja",
  version,
  source: {
    url: `https://github.com/ninja-build/ninja/archive/refs/tags/v${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [coreutils] : [gxx, coreutils, patchelf],
  script: `
    c++ -std=c++17 -O2 -DNDEBUG -DUSE_PPOLL -D__STDC_FORMAT_MACROS -D_LARGE_FILES -pthread -I. -o ninja \
      src/build.cc src/build_log.cc src/clean.cc src/clparser.cc src/debug_flags.cc src/deps_log.cc src/depfile_parser.cc src/disk_interface.cc src/dyndep.cc src/dyndep_parser.cc src/edit_distance.cc src/elide_middle.cc src/eval_env.cc src/graph.cc src/graphviz.cc src/jobserver.cc src/jobserver-posix.cc src/json.cc src/lexer.cc src/line_printer.cc src/manifest_parser.cc src/metrics.cc src/missing_deps.cc src/ninja.cc src/parser.cc src/real_command_runner.cc src/state.cc src/status_printer.cc src/string_piece_util.cc src/subprocess-posix.cc src/util.cc src/version.cc
    mkdir -p "$out/bin" "$out/share/licenses/ninja"
    install -m755 ninja "$out/bin/ninja"
    ${mac ? "" : `
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/libstdc++.so.6 /usr/lib/x86_64-linux-gnu/libgcc_s.so.1 "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/ninja"
    `}
    cp COPYING "$out/share/licenses/ninja/"
  `,
})
