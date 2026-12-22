# thorn-packages

Thorn's default registry. Each directory is one package. The rules for recipes are in [AGENTS.md](AGENTS.md): build from source, and never hardcode versions.

```sh
thorn search NAME
thorn info NAME
thorn versions NAME
thorn install NAME@VERSION
```

Run `thorn registry update` to fetch the latest snapshot of this repository. To test a local checkout, set `THORN_REGISTRY` to its absolute path.

## A package

| File | Purpose |
| --- | --- |
| `package.json` | `description`, `homepage`, SPDX `license`, `build` (`source`, `binary` or `bootstrap`), optional `platforms` and optional `delegate` routing rules. Thorn reads it for search and `info` without evaluating a recipe. |
| `default.js` | The recipe. It reads `thorn.version` and builds whatever version was requested. |
| `MAJOR.js`, `MAJOR.MINOR.js` | Only when a release line needs different build instructions. |
| `resolve.js` | Lists upstream releases for the index. Run by maintainers, never by the Thorn CLI. |

`.index/NAME.json` is generated from `resolve.js` and committed with the recipes.

## Platforms

A package that only supports some platforms lists them in `package.json`:

```json
{
  "platforms": ["linux-amd64", "darwin-arm64"]
}
```

Valid platform names are `linux-amd64`, `linux-arm64`, `darwin-arm64` and `windows-amd64`. Omitting `"platforms"` means the package works on all platforms. Recipes use `thorn.platform` for per-platform build differences, and platform-only tools or requirements are imported conditionally inside the branch that uses them, for example `requires: mac ? [] : [thorn.import("libc")]`, instead of passing a fake platform such as `{ platform: "linux-amd64" }` to `thorn.import(...)`.

## Resolution

For `foo@1.2.3`, Thorn tries `foo/1.2.3.js`, `foo/1.2.js`, `foo/1.js`, then `foo/default.js`. The selected recipe gets `thorn.version` and builds that release. `foo@1.2` selects the newest stable 1.2.x in the index, and aliases such as `foo@lts` come from the index too. An exact version that isn't in the index can still be requested.

An exact version is never silently replaced. A missing archive fails. A recipe can verify downloads against upstream's published checksum file (`source.checksums`). Otherwise Thorn records the digest it fetched in the project's `thorn.lock`, and later builds must match it. Literal URLs that never change, such as bootstrap seeds and Debian snapshot archives, pin a `sha256` in the recipe.

Projects record the chosen recipe, version, source digests and Git pins in their own `thorn.lock`. Keep repository history so a fresh machine can reconstruct old recipes. Each recipe is self-contained: its source URL, tools, libraries and commands live in that file.

## Discovering releases

`resolve.js` default-exports an async function that takes no arguments and returns `{ versions, aliases? }`. Versions are strings, or `{ version, recipe }` for an exception. Aliases map a name to an exact version.

```sh
./registry resolve NAME   # print one package's index data (Node 22.18+)
./registry index          # regenerate every .index/NAME.json
./registry index --check  # verify snapshots without contacting upstream
./registry check          # metadata, delegations, checksums, platforms
```

Don't run resolvers from an untrusted checkout.

## Delegation

When an upstream project maintains its own `thorn.js`, route versions to it with a `delegate` object in `package.json` instead of listing releases:

```json
{
  "description": "Example widget",
  "homepage": "https://example.org",
  "build": "source",
  "license": "MIT",
  "delegate": { "*": "github.com/example/widget@tag:v{version}" }
}
```

`{version}` is replaced with the requested version, so a new upstream release needs no change here. More specific rules (`"2.*"`, `"2"`, `"latest"`) win over `*`, and a local recipe beats a rule of equal specificity. The consuming project's lock pins the actual commit.

```sh
./registry delegate widget '*' 'github.com/example/widget@tag:v{version}'
./registry check
```

The command only edits the checkout. It doesn't grant repository access, run upstream code or authorize a binary cache. Confirm ownership when reviewing a delegation.

## Bootstraps and binaries

Every package builds from source. Prebuilt packages exist only as seeds: `NAME-bin` is upstream's own release of `NAME` that the source recipe compiles itself with (`go-bin`, `rust-bin`, `java-bin`), and `NAME-bootstrap` is a special-purpose seed such as a Debian-assembled compiler. The consumer picks the seed version in its import, for example `thorn.import("rust-bin@{major}.{minor-1}")`. Every archive in a bootstrap pins its SHA-256, and Debian archives come from `snapshot.debian.org`, which never deletes superseded builds. `thorn.unpack()` installs archives without running their scripts. With `sysroot: true`, an unpacked or source-built library is merged under the sandbox's `/usr` when used as a build tool.

## Cache hints

`cache.json` maps build IDs to canonical output digests, including build tools, so Thorn can look up a signed program before installing its compiler. Update it from reviewed public pack indexes after publication, and keep older entries for locked recipes. It contains no URLs or executable code.

```sh
jq -s '.[0] + (.[1].records | map({key: .id, value: .digest}) | from_entries)' \
  cache.json /path/to/reviewed-index.json | jq -S . > cache.json.new &&
  mv cache.json.new cache.json
```