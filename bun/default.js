// Temporary alias: recipes that still import "bun" (the delegated opencode
// recipe imports bun@1.4.4) get the versioned bun-bin seed. Remove once Bun
// builds from source (it needs Zig plus a custom WebKit/JSC build).
const bin = thorn.import("bun-bin@{version}")

// Re-export the seed itself so its libc requirement comes along.
export default bin
