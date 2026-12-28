#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-$(cd "$(dirname "$0")" && pwd)}"
cd "$PROJECT_DIR"

CAPTURE_URL="${CAPTURE_URL:?CAPTURE_URL is required}"
CAPTURE_DIR="${CAPTURE_DIR:?CAPTURE_DIR is required}"
RUNTIME_DIR="${RUNTIME_DIR:-/home/runner/work/_temp/omgithub-runtime}"

run() {
  printf '\n[capture] %s\n' "$*"
  /usr/bin/time -p "$@"
}

run mkdir -p "$CAPTURE_DIR"

printf '\n[capture] node %s\n' "$RUNTIME_DIR/scripts/default-capture.mjs"
set +e
/usr/bin/time -p node "$RUNTIME_DIR/scripts/default-capture.mjs"
status=$?
set -e

if [[ $status -ne 0 ]]; then
  # The runtime script exits nonzero for navigation/browser issues and rendering defects.
  # Preserve its exit code when it is infrastructure-related; 0/1/75 are handled below.
  if [[ $status -eq 75 ]]; then
    exit 75
  fi
  exit 1
fi

if [[ -s "$CAPTURE_DIR/final-desktop.png" && -s "$CAPTURE_DIR/final-mobile.png" ]]; then
  exit 0
fi

echo "Capture script did not produce both final PNG files." >&2
exit 1
