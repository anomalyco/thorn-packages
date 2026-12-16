export default async function resolve() {
  const response = await fetch("https://www.kernel.org/pub/software/scm/git/sha256sums.asc")
  if (!response.ok) throw new Error(`Git releases: HTTP ${response.status}`)
  const checksums = await response.text()
  // git/2.js assumes a modern build system and the Debian 12 dependency set.
  const versions = Array.from(checksums.matchAll(/ git-(2\.(?:[4-9]\d|\d{3,})\.\d+)\.tar\.xz$/gm), m => m[1])
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
