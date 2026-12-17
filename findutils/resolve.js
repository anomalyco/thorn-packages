// GNU publishes no checksum index; releases are listed by GNU mirrors.
const mirrors = ["https://ftpmirror.gnu.org", "https://mirror.csclub.uwaterloo.ca/gnu", "https://mirrors.ocf.berkeley.edu/gnu"]

async function listing(name) {
  for (const base of mirrors) {
    try {
      const response = await fetch(`${base}/${name}/`)
      if (response.ok) return await response.text()
    } catch {}
  }
  throw new Error(`GNU ${name} releases: no mirror responded`)
}

export default async function resolve() {
  const html = await listing("findutils")
  const versions = [...new Set(Array.from(html.matchAll(/href="findutils-(\d+(?:\.\d+)+)\.tar\.xz"/g), m => m[1]))]
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
