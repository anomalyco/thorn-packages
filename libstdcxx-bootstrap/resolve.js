export default async function resolve() {
  const response = await fetch("https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gcc-12/")
  if (!response.ok) throw new Error(`libstdcxx-bootstrap releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/libstdc\+\+-12-dev_([^"_]+)_amd64\.deb/g), m => m[1])
    .filter(v => /^[A-Za-z0-9][A-Za-z0-9._+-]*$/.test(v))
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
