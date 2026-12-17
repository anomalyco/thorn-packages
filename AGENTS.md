# thorn-packages policy

Two rules define this repository. Everything else supports them.

1. **Everything that can be built from source MUST be built from source.**
2. **Do not hardcode versions. Users must be able to install any version of a package.**

Existing single-version or binary-unpack recipes (including most entries added in the initial catalog bulk import) are migration debt — **never copy them as examples.**

---

## 1. Build from source (separate bootstraps, no disguised binaries)

- **Every bare package name (`foo`) compiles from upstream source inside Thorn's sandbox.**
  - Downloading and copying a prebuilt executable is a binary recipe, even when wrapped in `thorn.build(...)`.
  - A signed binary cache hit is what makes installs fast; never skip compilation in the recipe to save time.
- **Keep bootstrap seeds in separate `foo-bootstrap` packages.**
  - If a toolchain is self-hosting or breaks a dependency cycle (Rust, Go, GCC, Clang, glibc, etc.), put the minimal prebuilt binary in `foo-bootstrap` with `"build": "bootstrap"`.
  - The bare `foo` package imports `foo-bootstrap` and compiles `foo` from source (see `go/default.js` for the bootstrap-to-source pattern).
  - Never ship a prebuilt toolchain directly under the bare name (e.g., `rust` must build from source using `rust-bootstrap`, not unpack `static.rust-lang.org` under `rust` labeled `"bootstrap"`).
  - Keep bootstrap inputs minimal and comment which cycle they break. Verify seed downloads with upstream's checksum file, or let Thorn record the digest in the consumer's `thorn.lock`.
  - Pin Debian bootstrap archives via `snapshot.debian.org/archive/debian/<timestamp>/pool/...` — never `deb.debian.org`, which drops superseded builds.
- **No `foo-bin` packages unless building from source is genuinely impossible.**
  - Don't keep prebuilt alternatives next to a source package. When `foo` builds from source, delete `foo-bin`.
  - Source recipes build on every supported platform (linux-amd64 and darwin-arm64). A missing Mac build is a recipe to fix, not a reason for `foo-bin`.
  - Only closed-source software, or a build that's blocked by something concrete (for example a missing offline vendoring layer in Thorn), gets `foo-bin`. Document the blocker in the recipe and in `package.json`, and remove the package once the blocker is gone.
  - Never hide a binary download behind a bare source-looking name or `"bootstrap"`.
  - Never silently fall back from a failing source build to a prebuilt binary.

---

## 2. Never hardcode versions (install any version)

The whole point of `thorn-packages` is that a user can run `thorn install foo@1.2.3`, `thorn run foo@1.2`, or `thorn shell foo` without requiring a commit to this repo for every upstream release.

- **Use `thorn.version` in `default.js`.**
  - Construct the upstream source URL from `thorn.version` (see `node/default.js`, `git/2.js`, `postgres/17.js`).
  - Add a numbered file (e.g., `2.js`, `17.js`, `3.13.js`) **only** when the build instructions actually change for a major/minor line — never to pin a single release.
  - Do **not** hardcode a literal `version: "x.y.z"` and single `sha256` inside `default.js`.
  - **No exceptions:** `*-bootstrap` seeds are versioned packages too. They download whatever `thorn.version` asks for and list releases in `resolve.js`. The package that needs a seed chooses its version in the import (`thorn.import("rust-bootstrap@1.99")`), so only dependency requirements name versions, never a package's own recipe.
- **Discover versions in `resolve.js`, not in recipes.**
  - Provide `resolve.js` to return `{ versions, aliases? }` from upstream (e.g., release API, `index.json`, tag list). Keep release discovery strictly in `resolve.js` (run by maintainers via `./registry index`), never inside build scripts or runtime recipes.
  - Generated `.index/<name>.json` snapshots must **not** set `"fixed": true` for versioned packages, so Thorn still allows requesting an exact arbitrary version (`foo@x.y.z`) that isn't in the snapshot.
- **Don't block arbitrary versions with manual per-release SHA-256 tables.**
  - Prefer `source.checksums` pointing at upstream's published checksum file (like `node`, `git`, `postgres`) when upstream publishes one.
  - Otherwise, use `source: { url }` parameterized by `thorn.version` and let Thorn record the verified digest in the consumer's `thorn.lock` on first fetch (`source_pin`).
  - Do not hardcode a single `sha256` in `default.js` or maintain a hand-edited `checksums.js` just to satisfy a linter. A literal URL that can never change (such as a Debian snapshot archive) still pins its `sha256`.
  - Note on `delegate.json`: prefer version-pattern rules (e.g., `"*": "github.com/owner/repo@tag:v{version}"`) when upstream publishes matching tags; avoid locking `delegate.json` to a single stale commit unless necessary.

---

## 3. Platforms, dependencies, licenses, and checks

- **Platform checks:** Any recipe that downloads a platform-specific binary (whether `thorn.build(...)` or `thorn.unpack(...)`) or only builds on specific platforms must check `thorn.platform` and throw a clear error on unsupported platforms. `./registry check` / `index.mjs` should enforce this on both `thorn.build` and `thorn.unpack`.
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