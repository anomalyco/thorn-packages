export default async function resolve() {
  const response = await fetch("https://mirrors.ocf.berkeley.edu/gnu/gcc/")
  if (!response.ok) throw new Error(`gcc releases: HTTP ${response.status}`)
  const html = await response.text()
  // The recipe and Debian 12 bootstrap seed are tested with the GCC 12 line.
  // Exact versions outside the index remain installable with thorn@x.y.z.
  const versions = Array.from(new Set(Array.from(
    html.matchAll(/href="gcc-(12\.\d+\.\d+)\/"/g), m => m[1],
  )))
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
