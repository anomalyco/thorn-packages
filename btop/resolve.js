import { execFileSync } from "node:child_process"

export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/aristocratos/btop.git",
  ], { encoding: "utf8" })
  // btop 1.4.6 switched to C++23 (std::ranges::to), which needs the GCC 14
  // libstdc++; the registry's bootstrap compiler is GCC 12, so index up to
  // the latest C++20 release. btop@1.4.6+ still resolves but needs a newer gcc.
  const versions = Array.from(refs.matchAll(/refs\/tags\/v(\d+\.\d+\.\d+)$/gm), m => m[1])
    .filter(v => v.localeCompare("1.4.5", "en", { numeric: true }) <= 0)
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
