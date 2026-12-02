#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"

while read -r entry <&3; do
  name="$(jq -r '.key' <<< "$entry")"
  claude mcp get "$name" > /dev/null 2>&1 || claude mcp add-json --scope user "$name" "$(jq -c '.value' <<< "$entry")"
done 3< <(jq -c '.mcpServers | to_entries[]' "$root/config/mcp-servers.json")

claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install swift-lsp@claude-plugins-official
claude plugin install kotlin-lsp@claude-plugins-official
claude plugin install xcode@claude-plugins-official
