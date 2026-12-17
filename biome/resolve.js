import { execFileSync } from "node:child_process"

export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/biomejs/biome.git",
  ], { encoding: "utf8" })
  const versions = []
  for (const match of refs.matchAll(/^[0-9a-f]+\trefs\/tags\/(?:@biomejs\/biome@|cli\/v)([0-9]+\.[0-9]+\.[0-9]+)$/gm)) {
    // 2.6.9 and newer need git Cargo dependencies (see default.js), so they
    // stay out of the index until Thorn can vendor them.
    const [major, minor, patch] = match[1].split(".").map(Number)
    if (major > 2 || (major === 2 && (minor > 6 || (minor === 6 && patch >= 9)))) continue
    versions.push(match[1])
  }
  return {
    versions: [...new Set(versions)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })),
  }
}
