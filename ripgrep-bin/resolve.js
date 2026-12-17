export default async function resolve() {
  const response = await fetch("https://crates.io/api/v1/crates/ripgrep/versions", {
    headers: { "User-Agent": "thorn-packages registry (https://github.com/anomalyco/thorn-packages)" },
  })
  if (!response.ok) throw new Error(`ripgrep releases: HTTP ${response.status}`)
  const { versions } = await response.json()
  return {
    versions: versions
      .filter(release => !release.yanked && /^\d+\.\d+\.\d+$/.test(release.num))
      .map(release => release.num),
  }
}
