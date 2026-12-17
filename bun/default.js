// Compatibility import path for recipes that still import "bun".
// Bun is supplied by the versioned bun-bin prebuilt seed until an offline
// source build exists (it needs Zig plus a custom WebKit/JSC build).
const bin = thorn.import("bun-bin@{version}")

export default thorn.compose({
  "bin/bun": bin.path("bin/bun"),
  "bin/bunx": bin.path("bin/bunx"),
})
