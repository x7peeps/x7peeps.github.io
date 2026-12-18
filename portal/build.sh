#!/usr/bin/env bash
# 门户站构建：先把博客源里属于门户的内容同步进来，再生成真实数字，最后建站。
# 内容只有一个源（hugo-src），这个目录里不放任何正文。
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo="$(cd "$here/.." && pwd)"
dest="$here/content"

mkdir -p "$dest"

for section in 产品 关于 隐私政策; do
  src="$repo/hugo-src/content/$section"
  if [ ! -d "$src" ]; then
    echo "缺少源内容目录: $src" >&2
    exit 1
  fi
  rsync -a --delete "$src/" "$dest/$section/"
done

# 技能库数字（skills.x7peeps.com 的数据源）。抓不到不阻断构建，但必须说出来：
# 静默兜底会让门户带着上一次那份 data/skills.json 出货，页面上看不出任何异常（门户 lane 卡点 K-7）。
mkdir -p "$here/data"
skills_url=https://raw.githubusercontent.com/x7peeps/skills/main/data.json
skills_tmp="$here/data/skills.json.tmp"
if curl -sf -m 25 -o "$skills_tmp" "$skills_url"; then
  mv "$skills_tmp" "$here/data/skills.json"
else
  rm -f "$skills_tmp"
  echo "⚠️ 抓不到 ${skills_url}（curl 非 0 退出）：本轮沿用盘上已有的 portal/data/skills.json，技能数字可能是旧的" >&2
fi
if [ ! -s "$here/data/skills.json" ]; then
  rm -f "$here/data/skills.json"
  echo "⚠️ portal/data/skills.json 缺失或为空：首页技能数字将不显示（模板回退为 —）" >&2
fi

python3 "$here/scripts/snapshot.py"

# 先清空输出目录：hugo 不会删除上一次构建留下的文件，旧目录会被一起发到线上
rm -rf "$repo/portal-public"
hugo --source "$here" --destination "$repo/portal-public" --minify --baseURL "https://x7peeps.com/" "$@"

# 只发布严格列出的咖啡公开成品，不同步整棵 Hugo 静态目录。
mkdir -p "$repo/portal-public/coffee"
for public_file in app-icon.webp strategy-v1.json; do
  install -m 0644 "$repo/hugo-src/static/coffee/$public_file" "$repo/portal-public/coffee/$public_file"
done
# 两个支持页面与博客共用同一份源，门户只精确同步各自的 index.html。
for public_page in support privacy; do
  mkdir -p "$repo/portal-public/coffee/$public_page"
  install -m 0644 "$repo/hugo-src/static/coffee/$public_page/index.html" "$repo/portal-public/coffee/$public_page/index.html"
done
echo "构建完成: $repo/portal-public"
