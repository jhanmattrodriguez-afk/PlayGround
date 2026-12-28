#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-$(cd "$(dirname "$0")" && pwd)}"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
BUILD_DIR="$PROJECT_DIR/dist"
WORKER_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"

run() {
  printf '\n[start] %s\n' "$*"
  /usr/bin/time -p "$@"
}

run test -f "$PROJECT_DIR/index.html"
run mkdir -p "$BUILD_DIR" "$WORKER_WEB_DIR"

# This is a dependency-free static project. Build its deployable copy locally,
# correcting the global `top` name collision that prevents the source script from parsing.
printf '\n[start] Build static output: %s\n' "$BUILD_DIR/index.html"
/usr/bin/time -p python3 - "$PROJECT_DIR/index.html" "$BUILD_DIR/index.html" <<'PY'
from pathlib import Path
import sys

source = Path(sys.argv[1]).read_text(encoding="utf-8")
declaration = "function top(){"
invocation = "${top()}"
if source.count(declaration) != 1 or source.count(invocation) != 2:
    raise SystemExit("Expected app entry points were not found exactly; refusing to build.")
built = source.replace(declaration, "function renderTopbar(){", 1).replace(invocation, "${renderTopbar()}")
Path(sys.argv[2]).write_text(built, encoding="utf-8")
asset = Path(sys.argv[1]).parent / "assets" / "essay-quest-teacher-reactions.svg"
if not asset.is_file():
    raise SystemExit(f"Teacher reaction artwork is missing: {asset}")
output_asset = Path(sys.argv[2]).parent / "assets" / asset.name
output_asset.parent.mkdir(parents=True, exist_ok=True)
output_asset.write_bytes(asset.read_bytes())
PY

run python3 - "$PROJECT_DIR" "$BUILD_DIR" "$WORKER_WEB_DIR/deployment-output.json" <<'PY'
import json
import sys
from pathlib import Path

project, directory, output = map(Path, sys.argv[1:])
if not (directory / "index.html").is_file():
    raise SystemExit("Built static output is missing index.html.")
Path(output).write_text(json.dumps({"project": str(project.resolve()), "directory": str(directory.resolve())}) + "\n", encoding="utf-8")
PY

run test -n "$PORT"
printf '\n[start] Serving %s on 0.0.0.0:%s (foreground)\n' "$BUILD_DIR" "$PORT"
exec /usr/bin/time -p python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$BUILD_DIR"
