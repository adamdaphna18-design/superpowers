#!/usr/bin/env bash
# Test: Frontmatter Extraction
# Verifies the extractAndStripFrontmatter function in the superpowers plugin.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "=== Test: Frontmatter Extraction ==="

node "$SCRIPT_DIR/test-frontmatter.mjs"

echo ""
echo "=== All frontmatter extraction tests passed ==="
