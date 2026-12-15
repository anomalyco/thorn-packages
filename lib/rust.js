export default function rust({ name, bin, source }) {
  return thorn.build({
    name,
    source,
    tools: ["rust", "cc"],
    vendor: "cargo",
    script: `
      cargo build --frozen --release --bin ${bin}
      install -Dm755 target/release/${bin} "$out/bin/${bin}"
    `,
  })
}
