export default async function resolve() {
  const response = await fetch("https://mirrors.ocf.berkeley.edu/gnu/mpc/")
  if (!response.ok) throw new Error(`mpc releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = Array.from(new Set(Array.from(
    html.matchAll(/href="mpc-(\d+(?:\.\d+)+)\.tar\.(?:xz|gz)"/g), m => m[1],
  )))
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
