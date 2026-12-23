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
  delete process.env.GITHUB_TOKEN
  t.after(() => { if (token === undefined) delete process.env.GITHUB_TOKEN; else process.env.GITHUB_TOKEN = token })
  const assets = v => [`blood-${v}-linux-x86_64.tar.gz`, `blood-${v}-macos-arm64.tar.gz`, "SHA256SUMS.txt"].map(name => ({ name }))
  let auth
  t.mock.method(globalThis, "fetch", async (url, init) => {
    auth = init.headers.Authorization
    return Response.json([
      { tag_name: "v0.0.19", assets: assets("0.0.19") },
      { tag_name: "v0.0.18", assets: assets("0.0.18").slice(1) },
      { tag_name: "v0.0.17", draft: true, assets: assets("0.0.17") },
      { tag_name: "v0.0.2", prerelease: true, assets: assets("0.0.2") },
      { tag_name: "s54", assets: [] },
      { tag_name: "v0.0.20", assets: assets("0.0.20") },
    ])
  })
  assert.deepEqual(await resolve(), { versions: ["0.0.20", "0.0.19"] })
  assert.equal(auth, undefined)
})

test("resolve Blood source versions from public Blood release archives", async t => {
  const { default: resolve } = await import("./blood/resolve.js")
  const release = v => ({ tag_name: `v${v}`, assets: [`blood-${v}-linux-x86_64.tar.gz`, `blood-${v}-macos-arm64.tar.gz`, "SHA256SUMS.txt"].map(name => ({ name })) })
  t.mock.method(globalThis, "fetch", async () => Response.json(["0.0.19", "0.0.20"].map(release)))
  assert.deepEqual(await resolve(), { versions: ["0.0.20", "0.0.19"] })
})
test("discover FFmpeg releases from the tarball index", async t => {
  const { default: resolve } = await import("./ffmpeg/resolve.js")
  const html = '<a href="ffmpeg-8.1.4.tar.xz">x</a><a href="ffmpeg-8.1.2.tar.xz">x</a><a href="ffmpeg-8.0.1.tar.xz">x</a><a href="ffmpeg-8.1.3.tar.xz.sha256">h</a><a href="ffmpeg-9.1.tar.xz">x</a>'
  t.mock.method(globalThis, "fetch", async () => new Response(html))
  assert.deepEqual(await resolve(), { versions: ["9.1", "8.1.4", "8.1.2", "8.0.1"] })
})
