import assert from "node:assert/strict"
import test from "node:test"
test("discover ripgrep releases from crates.io", async t => {
  const { default: resolve } = await import("./ripgrep/resolve.js")
  t.mock.method(globalThis, "fetch", async () => Response.json({
    versions: [
      { num: "16.0.0", yanked: false },
      { num: "15.2.1", yanked: true },
      { num: "15.2.0", yanked: false },
      { num: "15.0.0-rc.1", yanked: false },
    ],
  }))
  assert.deepEqual(await resolve(), { versions: ["16.0.0", "15.2.0"] })
})
test("discover new Node majors without changing recipes or moving LTS", async t => {
  const { default: node } = await import("./node/resolve.js")
  const files = ["linux-x64"]
  t.mock.method(globalThis, "fetch", async () => Response.json([
    { version: "v28.0.0-rc.1", files },
    { version: "v27.1.0", files },
    { version: "v26.2.0", files: ["osx-x64-tar"], lts: "Example" },
    { version: "v26.1.0", files, lts: "Example" },
    { version: "v25.9.0", files },
    { version: "v11.15.0", files },
  ]))
  assert.deepEqual(await node(), { versions: ["27.1.0", "26.1.0", "25.9.0"], aliases: { lts: "26.1.0" } })
})

test("discover HAProxy releases from the download index", async t => {
  const { default: resolve } = await import("./haproxy/resolve.js")
  const pages = {
    "https://www.haproxy.org/download/": '<a href="3.5/">3.5/</a><a href="2.0/">2.0/</a><a href="patches/">patches/</a>',
    "https://www.haproxy.org/download/3.5/src/": '<a href="haproxy-3.5.1.tar.gz">haproxy-3.5.1.tar.gz</a><a href="haproxy-3.5.0.tar.gz">haproxy-3.5.0.tar.gz</a><a href="haproxy-3.6-dev1.tar.gz">dev</a>',
    "https://www.haproxy.org/download/2.0/src/": '<a href="haproxy-2.0.10.tar.gz.sha256">sha</a><a href="haproxy-2.0.10.tar.gz">haproxy-2.0.10.tar.gz</a><a href="haproxy-2.0.2.tar.gz">haproxy-2.0.2.tar.gz</a>',
  }
  t.mock.method(globalThis, "fetch", async url => pages[url] ? new Response(pages[url]) : new Response("", { status: 404 }))
  assert.deepEqual(await resolve(), { versions: ["3.5.1", "3.5.0", "2.0.10", "2.0.2"] })
})

test("discover Blood releases that ship both archives and checksums", async t => {
  const { default: resolve } = await import("./blood-bin/resolve.js")
  const token = process.env.GITHUB_TOKEN
  process.env.GITHUB_TOKEN = "test"
  t.after(() => { if (token === undefined) delete process.env.GITHUB_TOKEN; else process.env.GITHUB_TOKEN = token })
  const assets = v => [`blood-${v}-linux-x86_64.tar.gz`, `blood-${v}-macos-arm64.tar.gz`, "SHA256SUMS.txt"].map(name => ({ name }))
  let auth
  t.mock.method(globalThis, "fetch", async (url, init) => {
    auth = init.headers.Authorization
    return Response.json([
      { tag_name: "v0.0.10", assets: assets("0.0.10") },
      { tag_name: "v0.0.9", assets: assets("0.0.9").slice(1) },
      { tag_name: "v0.0.8", draft: true, assets: assets("0.0.8") },
      { tag_name: "v0.0.2", prerelease: true, assets: assets("0.0.2") },
      { tag_name: "s54", assets: [] },
      { tag_name: "v0.0.7", assets: assets("0.0.7") },
    ])
  })
  assert.deepEqual(await resolve(), { versions: ["0.0.10", "0.0.7"] })
  assert.equal(auth, "Bearer test")
})

test("build Blood only where the previous patch release can seed it", async t => {
  const { default: resolve } = await import("./blood/resolve.js")
  const token = process.env.GITHUB_TOKEN
  process.env.GITHUB_TOKEN = "test"
  t.after(() => { if (token === undefined) delete process.env.GITHUB_TOKEN; else process.env.GITHUB_TOKEN = token })
  const release = v => ({ tag_name: `v${v}`, assets: [`blood-${v}-linux-x86_64.tar.gz`, `blood-${v}-macos-arm64.tar.gz`, "SHA256SUMS.txt"].map(name => ({ name })) })
  t.mock.method(globalThis, "fetch", async () => Response.json(["0.0.10", "0.0.9", "0.0.7", "0.0.4", "0.0.3"].map(release)))
  assert.deepEqual(await resolve(), { versions: ["0.0.10", "0.0.4"] })
})