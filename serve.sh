#!/usr/bin/env bash
# Serve the Clyne design system locally.
# Usage: ./serve.sh [port]
#
# Opens:
#   http://localhost:PORT/project/index.html       — the website
#   http://localhost:PORT/project/Clyne%20Rebrand.html  — the design board

PORT=${1:-3000}
ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "Clyne — local server"
echo "  Website:      http://localhost:$PORT/project/index.html"
echo "  Design board: http://localhost:$PORT/project/Clyne%20Rebrand.html"
echo ""

# Try Python 3, Python 2, then Node http-server
if command -v python3 &>/dev/null; then
  python3 -m http.server "$PORT" --directory "$ROOT"
elif command -v python &>/dev/null; then
  cd "$ROOT" && python -m SimpleHTTPServer "$PORT"
elif command -v npx &>/dev/null; then
  npx --yes http-server "$ROOT" -p "$PORT" -c-1 --cors
else
  echo "Error: need python3, python, or node/npx to serve files."
  exit 1
fi
