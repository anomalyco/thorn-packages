const cmp = (a, b) => {
  const x = a.split(".").map(Number)
  const y = b.split(".").map(Number)
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]
}

export default async function resolve() {
  const versions = new Set()
  const used = new Set()
  let after = ""
  for (let page = 0; page < 40; page++) {
    const url = "https://github.com/rust-lang/rust/tags" + (after ? `?after=${after}` : "")
    const response = await fetch(url)
    if (!response.ok) throw new Error(`rust releases: HTTP ${response.status}`)
    const html = await response.text()
    for (const match of html.matchAll(/\/rust-lang\/rust\/releases\/tag\/(\d+\.\d+\.\d+)/g)) {
      if (match[1].split(".")[0] !== "0") versions.add(match[1])
    }
    const cursors = [...new Set([...html.matchAll(/tags\?after=(\d+\.\d+\.\d+)/g)].map(match => match[1]))]
      .filter(cursor => cursor !== after && !used.has(cursor))
      .sort(cmp)
    if (!cursors.length) break
    after = cursors[0]
    used.add(after)
  }
  return { versions: [...versions].sort((a, b) => cmp(b, a)) }
}
