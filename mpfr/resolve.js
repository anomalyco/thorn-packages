export default async function resolve() {
  const response = await fetch("https://mirrors.ocf.berkeley.edu/gnu/mpfr/")
  if (!response.ok) throw new Error(`mpfr releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = Array.from(new Set(Array.from(
    html.matchAll(/href="mpfr-(\d+(?:\.\d+)+)\.tar\.xz"/g), m => m[1],
  )))
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
