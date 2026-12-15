import assert from "node:assert/strict"
import test from "node:test"
import resolve from "./ripgrep/resolve.js"

test("list every supported stable release across pages", async t => {
  t.mock.method(globalThis, "fetch", async url => {
    const page = new URL(url).searchParams.get("page")
    if (page === "1") {
      return Response.json([
        { tag_name: "15.2.0" },
        { tag_name: "16.1.0", draft: true },
        { tag_name: "16.0.0-rc.1" },
        { tag_name: "16.0.1", prerelease: true },
      ], { headers: { Link: '<https://api.github.com/example?page=2>; rel="next"' } })
    }
    assert.equal(page, "2")
    return Response.json([
      { tag_name: "14.1.0" },
      { tag_name: "v15.2.0" },
      { tag_name: "15.10.0" },
      { tag_name: "16.0.0" },
    ])
  })
  assert.deepEqual(await resolve(), { versions: ["16.0.0", "15.10.0", "15.2.0"] })
})

test("a failed page must not publish a partial index", async t => {
  t.mock.method(globalThis, "fetch", async url =>
    url.endsWith("page=1")
      ? Response.json([{ tag_name: "16.0.0" }], { headers: { Link: '<next>; rel="next"' } })
      : new Response(null, { status: 403 }))
  await assert.rejects(resolve(), /HTTP 403 on page 2/)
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
  ]))
  assert.deepEqual(await node(), { versions: ["27.1.0", "26.1.0", "25.9.0"], aliases: { lts: "26.1.0" } })
})
