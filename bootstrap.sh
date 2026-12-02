#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")" && pwd)"
agents=(github-copilot claude-code pi)
xcode_skills="${XDG_CACHE_HOME:-$HOME/.cache}/toolbox/xcode-skills"

for tool in brew node; do
  command -v "$tool" > /dev/null || { echo "$tool is required" >&2; exit 1; }
done

brew bundle --file="$root/Brewfile"

gh auth status > /dev/null 2>&1 || gh auth login
gh extension install github/gh-stack 2> /dev/null || gh extension upgrade github/gh-stack

if ! command -v android > /dev/null; then
  case "$(uname -m)" in
    arm64) android_platform=darwin_arm64 ;;
    *) android_platform=darwin_x86_64 ;;
  esac
  curl -fsSL "https://dl.google.com/android/cli/latest/$android_platform/install.sh" | bash
fi

npx --yes skills add "$root" --global --agent "${agents[@]}" --yes

mkdir -p "$xcode_skills"
if xcrun agent skills export --output-dir "$xcode_skills" --replace-existing > /dev/null 2>&1; then
  npx --yes skills add "$xcode_skills" --global --agent "${agents[@]}" --yes
else
  echo "Xcode agent skills not available: install Xcode 27 or later to get them" >&2
fi

if command -v copilot > /dev/null; then "$root/agents/copilot-cli.sh"; fi
if command -v claude > /dev/null; then "$root/agents/claude-code.sh"; fi
if command -v pi > /dev/null; then "$root/agents/pi.sh"; fi
