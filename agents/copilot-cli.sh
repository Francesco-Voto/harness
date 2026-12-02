#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
copilot_home="${COPILOT_HOME:-$HOME/.copilot}"
mcp_config="$copilot_home/mcp-config.json"
lsp_config="$copilot_home/lsp-config.json"

mkdir -p "$copilot_home"
[ -f "$mcp_config" ] || echo '{}' > "$mcp_config"
[ -f "$lsp_config" ] || echo '{}' > "$lsp_config"

jq --slurpfile source "$root/config/mcp-servers.json" '
  .mcpServers = (.mcpServers // {}) + (
    $source[0].mcpServers
    | map_values(. + {tools: ["*"]} + (if has("command") then {type: "local"} else {} end))
  )
' "$mcp_config" > "$mcp_config.tmp"
mv "$mcp_config.tmp" "$mcp_config"

jq --slurpfile source "$root/config/lsp-servers.json" '
  .lspServers = (.lspServers // {}) + $source[0].lspServers
' "$lsp_config" > "$lsp_config.tmp"
mv "$lsp_config.tmp" "$lsp_config"
