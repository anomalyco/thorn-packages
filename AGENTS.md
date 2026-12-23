# thorn-packages policy

Two rules define this repository. Everything else supports them.

1. **Everything that can be built from source MUST be built from source.**
2. **Do not hardcode versions. Users must be able to install any version of a package.**

Existing single-version or binary-unpack recipes (including most entries added in the initial catalog bulk import) are migration debt — **never copy them as examples.**

---

## 1. Build from source

- **Every package compiles from upstream source inside Thorn's sandbox.**
  - Downloading and copying a prebuilt executable is a binary, even when wrapped in `thorn.build(...)`.
  - A signed binary cache hit is what makes installs fast; never skip compilation in the recipe to save time.
- **Prebuilt packages exist only to bootstrap something.**
  - `foo-bin` is upstream's own prebuilt release of `foo`, used as a seed: `go-bin` is the official Go release that `go` compiles itself with, `rust-bin` the official Rust release for `rust`. `"build": "binary"`, imported by `foo` (`thorn.import("rust-bin@{major}.{minor-1}")`).
  - `foo-bootstrap` is a special-purpose seed that isn't simply upstream's release of `foo`, such as a Debian-assembled compiler with support libraries or a minimal tool set that breaks a cycle. `"build": "bootstrap"`.
  - There are no other `-bin` packages: no prebuilt alternatives next to source packages, and no `-bin` for platforms a source recipe doesn't support yet. Fix the recipe instead.
  - Keep seeds minimal and comment which cycle they break. Seeds are versioned like every other package.
  - Pin Debian archives via `snapshot.debian.org/archive/debian/<timestamp>/pool/...` — never `deb.debian.org`, which drops superseded builds.
- **Source recipes build on every supported platform.** Declare the supported platforms in `package.json` with `"platforms"` (for example `["linux-amd64", "darwin-arm64"]`); omit it for platform-independent packages. Use `thorn.platform` for per-platform differences, document any concrete reason a package can only build on fewer platforms, and put platform-specific imports in conditionals so they are only evaluated on the platforms that use them.
- **Software that can't be built from source** (closed source, or blocked by a missing Thorn feature) doesn't belong under a bare name. Leave it out, or build the missing support in Thorn first, and write down the blocker.
- **Temporary exception: `libc`, `libcrypt`, and `cxxruntime`** are the Debian-built platform base every Linux build links against (glibc, loader, Linux headers, libxcrypt, libstdc++, libgcc). They stay as they are until `gcc` builds from source; then they come from source too, with the Debian copies as `-bootstrap` seeds.
- **Never silently fall back** from a failing source build to a prebuilt binary.

---

## Linking

- Packages must never depend on host userland libraries. On Linux, every `DT_NEEDED` entry beyond the host loader and glibc must be provided by a package in `requires`, which Thorn wires into the store RPATH; declare `libcrypt` and other libraries explicitly instead of copying them out of the `libc` seed or relying on host `/usr/lib`.
- On macOS, library packages build static-only by default (`--disable-shared --enable-static`, `--static`, or the equivalent) so they never bake an `LC_ID_DYLIB` such as `/usr/local/lib/lib*.dylib` into consumers. Use an intra-package `@loader_path` reference only when a shared library is genuinely required.
- The strict post-build audit rejects any `DT_NEEDED` or `LC_LOAD_DYLIB` that resolves outside the package's `requires` closure (or its own `$ORIGIN` / `@loader_path` closure).

---

## 2. Never hardcode versions (install any version)

The whole point of `thorn-packages` is that a user can run `thorn install foo@1.2.3`, `thorn run foo@1.2`, or `thorn shell foo` without requiring a commit to this repo for every upstream release.

- **Use `thorn.version` in `default.js`.**
  - Construct the upstream source URL from `thorn.version` (see `node/default.js`, `git/2.js`, `postgres/17.js`).
  - Add a numbered file (e.g., `2.js`, `17.js`, `3.13.js`) **only** when the build instructions actually change for a major/minor line — never to pin a single release.
  - Do **not** hardcode a literal `version: "x.y.z"` and single `sha256` inside `default.js`.
  - **No exceptions:** `*-bin` seeds are versioned packages too. They download whatever `thorn.version` asks for and list releases in `resolve.js`. The package that needs a seed chooses its version in the import (`thorn.import("rust-bin@1.99")`), so only dependency requirements name versions, never a package's own recipe.
- **Discover versions in `resolve.js`, not in recipes.**
  - Provide `resolve.js` to return `{ versions, aliases? }` from upstream (e.g., release API, `index.json`, tag list). Keep release discovery strictly in `resolve.js` (run by maintainers via `./registry index`), never inside build scripts or runtime recipes.
  - Generated `.index/<name>.json` snapshots must **not** set `"fixed": true` for versioned packages, so Thorn still allows requesting an exact arbitrary version (`foo@x.y.z`) that isn't in the snapshot.
- **Don't block arbitrary versions with manual per-release SHA-256 tables.**
  - Prefer `source.checksums` pointing at upstream's published checksum file (like `node`, `git`, `postgres`) when upstream publishes one.
  - Otherwise, use `source: { url }` parameterized by `thorn.version` and let Thorn record the verified digest in the consumer's `thorn.lock` on first fetch (`source_pin`).
  - Do not hardcode a single `sha256` in `default.js` or maintain a hand-edited `checksums.js` just to satisfy a linter. A literal URL that can never change (such as a Debian snapshot archive) still pins its `sha256`.
  - Note on the `delegate` field in `package.json`: prefer version-pattern rules (e.g., `"*": "github.com/owner/repo@tag:v{version}"`) when upstream publishes matching tags; avoid locking a delegation to a single stale commit unless necessary.

---

## 3. Platforms, dependencies, licenses, and checks

- **Platforms:** A package's supported platforms live in `package.json` as an optional `"platforms"` array of valid platform names (`linux-amd64`, `linux-arm64`, `darwin-arm64`, `windows-amd64`). Omit `"platforms"` when a package works on every platform. When present it must be a non-empty array with no duplicates, and it should list the exact platforms the recipe supports, including recipes that download platform-specific binaries. Do not add boilerplate `if (...) throw new Error(...)` platform guards in `default.js`; if a package has a genuine version-dependent platform restriction, keep the union in `"platforms"` and only throw for the affected version.
- **Conditional imports:** Platform-specific tools and requirements must be imported conditionally so unsupported platforms never evaluate them, for example `requires: mac ? [] : [thorn.import("libc")]` or `const linuxTools = mac ? [] : [thorn.import("gcc"), thorn.import("coreutils")]`. Never fake another platform with `thorn.import("...", { platform: "linux-amd64" })`.
- **Explicit dependencies:** Declare every package whose files a recipe copies (e.g., `cxxruntime` for `libstdc++`).
- **Metadata & licenses:** Every package needs `package.json` with accurate `description`, `homepage` (`https://`), `build` (`source`, `binary`, `bootstrap`, etc.), and SPDX `license`. Install upstream license files under `$out/share/licenses/<name>` whenever the source/archive ships them.
- **Delegated recipes:** Apply the same policy to delegated upstream `thorn.js` recipes.
- **Verification before committing:**
  - Test an actual build with `THORN_CACHE=0` and a fresh `THORN_HOME`, then run the installed program (for versioned recipes, verify requesting an explicit `foo@x.y.z` works, not just `latest`).
  - Regenerate indexes with `./registry index` (or `--offline` when only checking/touching non-resolver snapshots) and run:
    ```sh
    ./registry check
    ./registry index --check
    node --test resolve.test.js
    ```