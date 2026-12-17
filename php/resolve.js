export default async function resolve() {
  const response = await fetch("https://dl.static-php.dev/static-php-cli/bulk/")
  if (!response.ok) throw new Error(`PHP releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = Array.from(html.matchAll(/php-(\d+\.\d+\.\d+)-cli-linux-x86_64\.tar\.gz/g), m => m[1])
    .filter((v, i, all) => all.indexOf(v) === i)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
