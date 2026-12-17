export default async function resolve() {
  const response = await fetch("https://libisl.sourceforge.io/")
  if (!response.ok) throw new Error(`isl releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = Array.from(new Set(Array.from(
    html.matchAll(/href="isl-(\d+(?:\.\d+)+)\.tar\.xz"/g), m => m[1],
  )))
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
