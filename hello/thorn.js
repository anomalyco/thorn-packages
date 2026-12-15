export default thorn.build({
  name: "hello",
  script: `
    mkdir -p "$out/bin"
    printf '#!/bin/sh\\necho hello\\n' > "$out/bin/hello"
    chmod +x "$out/bin/hello"
  `,
})
