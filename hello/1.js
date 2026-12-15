export default thorn.build({
  name: "hello",
  version: "1.0.0",
  script: `
    mkdir -p "$out/bin"
    printf '#!/bin/sh\\necho hello\\n' > "$out/bin/hello"
    chmod +x "$out/bin/hello"
  `,
})
