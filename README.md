# thorn-packages

**New packages should build from source.** Pin source code, declare the tools, and compile in the sandbox. A warm cache makes that build fast to install. Prebuilt alternatives belong under `NAME-bin`. Existing binary-only entries are migration work. See [the recipe policy](AGENTS.md).

Thorn's default recipes. Each directory names a package. One file can build a whole version line. Adding a patch upstream does not require a commit here.

```sh
thorn shell postgres@17.6
thorn run node@22.13.0 -- node --version
```

Use `thorn search` to browse the local catalog and `thorn info jq` to inspect a recipe selection. Run `thorn registry update` to fetch the latest snapshot from this repository. For local development, set `THORN_REGISTRY` to the absolute path of a checkout. Most recipes target Linux x86-64 and fail on other platforms with an explicit error. Apple Silicon packages include Node, Bun, Deno, fzf, gh, direnv, yq, shellcheck, starship, uv and ripgrep, the npm, pnpm, yarn, TypeScript and Prettier wrappers, and the prebuilt `go-bin`, `jq-bin`, `fd-bin`, `bat-bin`, `just-bin`, `zoxide-bin`, `hyperfine-bin`, `delta-bin`, `bottom-bin`, `dust-bin`, `tealdeer-bin`, `lazygit-bin` and `scc-bin`. Source recipes such as `go` and `jq` build only on Linux and point to their `-bin` package elsewhere. ripgrep is the one exception: OpenCode's recipe needs it on Apple Silicon, so it uses the upstream release there. Check `thorn info NAME` for source versus prebuilt platform differences.

## Cache hints

`cache.json` maps build IDs to canonical output digests, including build tools.
It lets Thorn look up a signed program before installing the compiler. Update
it from reviewed public pack indexes after publication, keeping older entries
for locked recipes. The index contains no URLs or executable code.

```sh
jq -s '.[0] + (.[1].records | map({key: .id, value: .digest}) | from_entries)' \
  cache.json /path/to/reviewed-index.json | jq -S . > cache.json.new &&
  mv cache.json.new cache.json
```

## Resolution

Use `default.js` when the same instructions work for every release. For example, [Node](node/default.js) reads `thorn.version` for all majors, including 12 through 26. Add a numbered file only when the instructions change. The index selects exact versions for major selectors and aliases such as `node@lts`.

For `postgres@17.6`, try `postgres/17.6.js`, `postgres/17.js`, then `postgres/default.js`. The selected recipe gets `thorn.version` and produces a package. [postgres/17.js](postgres/17.js) constructs its archive and upstream checksum URL from the requested version. It handles 17.5, 17.6 and other compatible 17.x releases. When an index is available, `postgres@17` selects its newest stable 17.x release. Snapshots in `.index/` travel with the recipes in Git. Run `thorn registry update` to refresh a client explicitly.

An exact version is never silently replaced. A missing archive or checksum fails. Every URL source pins a SHA-256, either in the recipe or, for version lines, in the package's `checksums.js` (see [python](python/checksums.js)), which the recipe imports with `thorn.import("./checksums.js")` and its resolver lists as the index. Node, Git and PostgreSQL read upstream's published checksum file instead; that guards against corruption but adds no authenticity beyond HTTPS. `thorn versions NAME` shows indexed releases and aliases, or recipe selectors when no index exists.

Projects record the chosen recipe, version, source digest and any Git pins in their own `thorn.lock`. Preserve repository history so a fresh machine can reconstruct old recipes. Each numbered recipe is self-contained: keep its source URL, tools, libraries and commands in that file.

## Registry-only discovery

Run `./registry resolve ripgrep` with Node 22.18+ to print the index data. The optional `resolve.js` default export takes no arguments. It returns all supported releases as `{ versions, aliases? }`, with strings for ordinary releases, `{ version, recipe }` for exceptions, and optional aliases mapping names to exact versions. A consumer can filter one result for listing or selecting a version.

List only releases the recipe has been built against. [git/resolve.js](git/resolve.js) starts at 2.40, and [ripgrep/resolve.js](ripgrep/resolve.js) lists the releases in its `checksums.js`.

These are ordinary JavaScript modules for registry maintainers. The Thorn CLI does not execute them. Run `./registry index` to generate `.index/<name>.json` snapshots. Commit the generated data alongside your changes. For a fixed release, declare the version once as a literal in the recipe. `./registry index --offline` regenerates fixed pins without contacting upstream; `./registry index --check` verifies snapshots without changing them. Both only re-validate the snapshots of packages with a `resolve.js`, since resolvers may contact upstream. `./registry check` validates delegations, `package.json` files, platform guards and index freshness. Add a `package.json` with `description`, `homepage`, `build` and an SPDX `license` for search. Thorn reads them at resolution time. Do not run resolvers from an untrusted checkout.

## Optional delegation

If the upstream project maintains a root `thorn.js`, add routing rules only to that package's `delegate.json`. For instance, to leave local recipes for version 1 and hand version 2 to upstream:

```json
{
  "2.*": "github.com/example/widget@tag:v{version}",
  "2": "github.com/example/widget@tag:v2",
  "latest": "github.com/example/widget@tag:latest"
}
```

Only include rules matching the project's real refs. `2.*` applies to dotted versions like `2.4.1`; it doesn't match `2` itself. `*` matches numeric requests. Aliases require their own rule. Targets may specify a tag, branch or full commit. Literal `{version}` is replaced with the requested selector. The consuming lock pins the actual Git commit.

Resolution tries the most specific match first. At each level a local recipe beats a rule of equal specificity: `2.4.1.js` beats the `2.4.1` rule; `2.4.js` beats `2.4.*`. Remove the corresponding local recipe if handing that whole line to upstream. A project with an existing lock keeps the old selection until an update.

```sh
./registry delegate widget '2.*' 'github.com/example/widget@tag:v{version}'
./registry check
git diff
```

The command edits the checkout for review. It does not grant repository access, execute upstream code, or authorize a binary cache. Confirm ownership when reviewing a delegation change.

### Private releases

The [Blood entry](blood/delegate.json) pins the upstream recipe by commit. The public registry contains neither the compiler nor the recipe. With repository access, an authenticated GitHub CLI, and a Thorn build supporting private delegations:

```sh
thorn registry update
THORN_GITHUB_REPO=anomalyco/blood-private thorn install blood
blood --version
```

On Linux, `blood` builds the tagged source with the previous compiler seed and generates the matching standard library. `blood-bin` selects the pinned release archive. On Apple Silicon both currently use the release. Native compilation requires Clang 16+ or Xcode Command Line Tools. Use `./registry index --offline` after adding an exact release mapping. A delegation made exclusively of exact three-part releases gets an index for versions and prefix selection.

## Source builds and bootstrap inputs

Use a pinned source archive and an explicit build script. Use a previous compiler release to break self-hosting cycles. Keep prebuilt alternatives under `NAME-bin` when converting user-facing programs, and label seed packages clearly. A cache hit for a source build does not change its classification.

Set `build` in `package.json` so `thorn info` can show the method offline without evaluating the recipe. Use `source` for a local build, `binary` for a prebuilt distribution (including scripts that just repackage one), or `bootstrap` for foundation tools. Document platform exceptions explicitly. This describes the final artifact, not the full dependency closure.

Make uses upstream's `build.sh` with no Make input. The GCC bootstrap package includes prebuilt support libraries so building zlib, zstd and GMP doesn't depend on the regular GCC package that consumes them. The regular `gcc` package copies it without those libraries and requires the source-built ones instead. The compiler itself is still prebuilt. Debian archives are pinned through `snapshot.debian.org`, which never deletes superseded builds. Source-built development libraries use `sysroot: true` just like unpacked ones.

## bpack

`THORN_GITHUB_REPO=anomalyco/blood-private thorn install bpack` builds the
[standalone OCI image builder](https://github.com/anomalyco/bpack) on Linux
x86-64. The registry delegates to bpack's pinned source recipe. Building
requires private Blood access through `gh`; running the static binary does not.

## OpenCode

`thorn install opencode` builds the headless CLI from the pinned upstream source with `bun@1.4.4`, the committed model catalog, and ripgrep. It requires Thorn 0.3.3 or newer for `bun.lock` support.

## Current examples

Git, Python, PostgreSQL and ripgrep use source builds. Node installs upstream Linux x64 archives. The compiler and its dependencies are ordinary packages. Use `const gcc = thorn.import("gcc")` and `tools: [gcc]`. When a tool needs other packages to run inside a build, declare those in its `requires` array.

`thorn.unpack({ name, version, archives })` bootstraps tools without running installation scripts. Every entry pins an HTTPS URL and SHA-256. By default the top directory is stripped. A named `prefix` selects a subtree, while `"deb"` selects the development files in a Debian archive. With `sysroot: true` those files are merged under the sandbox's `/usr` when used as a build tool. File collisions fail. The host needs no distro packages.
