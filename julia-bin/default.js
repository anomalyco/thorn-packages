if (thorn.platform !== "linux-amd64") throw new Error(`julia-bin is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version
const [major, minor] = version.split(".")

// Prebuilt because Julia's source build needs LLVM, OpenBLAS, libgmp/libmpfr,
// libunwind, SuiteSparse and other prebuilt binary dependencies downloaded at
// build time; Thorn's sandbox has no network and cannot vendor them yet.
export default thorn.build({
  name: "julia-bin",
  version,
  source: {
    url: `https://julialang-s3.julialang.org/bin/linux/x64/${major}.${minor}/julia-${version}-linux-x86_64.tar.gz`,
  },
  script: `
    cp -R bin etc include lib libexec share LICENSE.md "$out/"
  `,
})
