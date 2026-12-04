#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"

while read -r entry <&3; do
  name="$(jq -r '.key' <<< "$entry")"

  if [ "$(jq -r '.value.type // "stdio"' <<< "$entry")" = http ]; then
    pi mcp add "$name" --url "$(jq -r '.value.url' <<< "$entry")"
    continue
  fi

  command=()
  while IFS= read -r part; do command+=("$part"); done < <(jq -r '.value | [.command] + .args | .[]' <<< "$entry")
  pi mcp add "$name" -- "${command[@]}"
done 3< <(jq -c '.mcpServers | to_entries[]' "$root/config/mcp-servers.json")

installed="$(pi list)"
while IFS= read -r package <&3; do
  grep -qxF "  $package" <<< "$installed" || pi install "$package"
done 3< <(jq -r '.packages[]' "$root/config/pi-packages.json")

pi update --extensions
