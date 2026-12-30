#!/usr/bin/env bash
# 只同步公开版使用的渲染和测量模块。参数为 video2action/assets/viewer 目录。
set -euo pipefail
src=${1:?请提供上游 viewer 目录}
out="$(dirname "$0")/../static/spine-viewer/core"
files=(model.mjs rig.mjs spine-render.mjs inspect-model.mjs vendor/spine-webgl.js vendor/LICENSE.spine-runtimes)
for f in "${files[@]}"; do test -s "$src/$f"; done
rev=$(git -C "$src" log -1 --format=%H -- .)
mkdir -p "$out/vendor"
for f in "${files[@]}"; do cp "$src/$f" "$out/$f"; done
echo "$rev" > "$out/revision.txt"
