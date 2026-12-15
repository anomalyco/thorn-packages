export default async function resolve() {
  const response = await fetch("https://www.kernel.org/pub/software/scm/git/sha256sums.asc")
  if (!response.ok) throw new Error(`Git releases: HTTP ${response.status}`)
  const checksums = await response.text()
  return { versions: Array.from(checksums.matchAll(/ git-(2\.\d+\.\d+)\.tar\.xz$/gm), m => m[1]) }
}
