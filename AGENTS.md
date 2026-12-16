# Recipe policy

**Build packages from source.** A bare name such as `foo` should fetch pinned source and compile it inside Thorn's sandbox. A signed cache hit is a shortcut for that build. Downloading and copying an upstream executable is a binary recipe, even inside `thorn.build()`.

- Prefer a pinned source release, explicit tool imports and a self-contained script. Test an actual build with `THORN_CACHE=0` and a fresh `THORN_HOME`, then run the installed program.
- Use `foo-bin` for a separate prebuilt distribution. Don't silently fall back to a binary when a source build fails. Report unsupported platforms explicitly.
- Keep prebuilt bootstrap inputs minimal. Explain what cycle they break and pin every archive's checksum. Mark platform-specific exceptions accurately in `package.json`.
- Pin a SHA-256 for every URL source. Pin Debian archives through `snapshot.debian.org/archive/debian/<timestamp>/pool/...`, never `deb.debian.org`, which drops superseded builds.
- A recipe that downloads a platform-specific binary must check `thorn.platform` and throw for anything else. `./registry check` enforces this.
- Declare every package whose files a recipe copies, such as `cxxruntime` for `libstdc++`. Record an SPDX `license` in `package.json` and install upstream license files under `$out/share/licenses/NAME` when the archive ships them.
- Existing binary-only entries are migration work, not examples for new packages.
- Apply the same policy to delegated upstream `thorn.js` recipes. Keep release discovery in registry-side resolvers, never build helpers.
