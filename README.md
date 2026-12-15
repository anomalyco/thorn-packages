# thorn-packages

The default package registry for Thorn. This repository supplies names, release records and recipes. It does not build packages on every update. The current catalog targets Linux x86-64.

```sh
thorn versions node
thorn shell node@22.14.0
thorn run node@22 -- node --version
```

Check this repository out next to `thorn`, or set `THORN_REGISTRY` to the absolute checkout path. `thorn.import("node@22.14.0")` returns a package regardless of who maintains the recipe.

## Add a release

Each package has `releases.json`. Add a literal key for each **software** release. Do not make a branch per version. `aliases.latest` is the default selection, not a claim that a release is the newest upstream. Major and minor prefixes select the highest stable matching numeric release. A full version must exist.

```json
{
  "aliases": { "latest": "1.2.3" },
  "releases": {
    "1.2.3": {}
  }
}
```

For 1.2.3 Thorn looks for `1.2.3.js`, then `1.2.js`, `1.js` and `thorn.js`. Use `thorn.version` in that module. Keep private helper functions in the package directory or `../lib`. A `sha256` on a release can pin the default archive used by a recipe. For example, Node metadata comes from the upstream [release index](https://nodejs.org/dist/index.json) and each release's `SHASUMS256.txt`. Version coverage is explicit; there is no automatic version discovery.

The registry has no shared `thorn.lock`. Projects lock concrete selections. Keep recipes and helper history available. Do not delete the old recipe files at handoff.

## Hand a package to its upstream project

Suppose `widget` already has releases here. The upstream project commits `thorn.js` at its root and a `thorn.lock` for its external inputs. It can build its own source with `source: "."`. After confirming the owner, make one reviewable edit:

```sh
./registry delegate widget github.com/example/widget
```

This records the repository allowed to supply **new** releases. No published entry is redirected. For the first upstream release:

```sh
./registry release widget 2.0.0 --latest
```

The command defaults to the tag `v2.0.0`. Supply another tag or a full commit as an optional third argument, e.g. `./registry release widget 1.9.1 maintenance-1.9.1` for a backfill. The command fetches only the configured repository, checks for a regular `thorn.js` without executing it, and writes its full commit into the release record. `--latest` moves the default alias. Reusing an existing version is rejected.

```sh
./registry check HEAD
git diff
```

Submit the change for review. The CLI edits a checkout; it does not grant GitHub permissions or publish by itself. Owners can submit changes via pull requests without write access to other packages. Validate repository ownership at review. CI checks the index against its base and rejects deleted or modified historical release records. Never treat a package handoff as authority to sign arbitrary cache entries or alter past releases.

A delegated package **name** still selects a published version. `thorn.import("github.com/example/widget@main")` explicitly selects a Git branch instead. Upstream authors should keep published commits available.

## Bootstrap catalog

Git, PostgreSQL, Python and ripgrep use source builds. Node uses Linux x64 binaries from nodejs.org; the current Node helper installs an archive, not a source checkout. These recipes are a development baseline with explicit tool and platform assumptions.
