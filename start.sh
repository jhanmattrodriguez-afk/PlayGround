#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"
export PORT="${PORT:-3000}"

/usr/bin/time -p npm install --no-audit --no-fund
/usr/bin/time -p npm run build

metadata_dir="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
export PROJECT_DIR METADATA_DIR="$metadata_dir"
/usr/bin/time -p mkdir -p "$metadata_dir"
/usr/bin/time -p node -e 'const fs=require("node:fs"); const path=require("node:path"); fs.writeFileSync(path.join(process.env.METADATA_DIR,"deployment-output.json"), JSON.stringify({project:process.env.PROJECT_DIR,directory:path.join(process.env.PROJECT_DIR,"dist")}))'

exec /usr/bin/time -p node start.mjs
