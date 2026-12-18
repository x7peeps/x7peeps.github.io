#!/usr/bin/env node
// 门户站构建产物的静态契约：不启浏览器，只查「结构有没有塌」。
// 视觉与几何由 portal/scripts/probe.py 负责（本机跑，需要 playwright）。

import fs from "node:fs";
import path from "node:path";

const root = process.argv[2] || "portal-public";
const fail = [];
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const home = read("index.html");
const must = [
  [/<h1[^>]*>x7peeps<\/h1>/, "首页缺 h1：x7peeps"],
  [/独立工作室/, "首页缺品类词「独立工作室」"],
  [/blog\.x7peeps\.com/, "首页没有博客入口"],
  [/prompt\.x7peeps\.com/, "首页没有提示词入口"],
  [/skills\.x7peeps\.com/, "首页没有技能库入口"],
  [/tools\.x7peeps\.com/, "首页没有工具入口"],
];
for (const [re, msg] of must) if (!re.test(home)) fail.push(msg);

// minify 会把 class="btn" 压成 class=btn，两种写法都要算
const btn = (home.match(/class=(?:"btn"|btn(?=[\s>]))/g) || []).length;
if (btn !== 1) fail.push(`首页主按钮应恰好 1 个，实际 ${btn}`);

for (const bad of ["{{", "}}", "undefined", "NaN", "<no value>"]) {
  if (home.includes(bad)) fail.push(`首页出现模板残留/空值: ${bad}`);
}

// 产品：首页、产品索引入口以及详情页。
const productNames = ["澄片", "灵感工坊", "OfflinePassbook", "AInative", "Dark Directory Hugo Theme", "Bot World 中文版", "一杯咖啡"];
for (const n of productNames) {
  if (!home.includes(n)) fail.push(`首页缺产品: ${n}`);
}

const productsIndex = read(path.join("产品", "index.html"));
const cards = (productsIndex.match(/<li><a href=/g) || []).length;
if (cards !== productNames.length) fail.push(`/产品/ 应有 ${productNames.length} 个入口，实际 ${cards}`);

for (const dir of ["澄片", "灵感工坊", "OfflinePassbook", "AInative", "dark-directory-hugo-theme", "bot-world-plugin-cn", "一杯咖啡"]) {
  const f = path.join(root, "产品", dir, "index.html");
  if (!fs.existsSync(f)) fail.push(`缺产品详情页: 产品/${dir}`);
}

// 应用策略源只可发布公钥可校验的数据；保留产品页导航与公开成品的契约。
const coffee = read(path.join("产品", "一杯咖啡", "index.html"));
const datadir = path.join(root, "coffee");
const expectedCoffee = ["app-icon.webp", "privacy", "strategy-v1.json", "support"];
const actualCoffee = fs.existsSync(datadir) ? fs.readdirSync(datadir).sort() : [];
if (JSON.stringify(actualCoffee) !== JSON.stringify(expectedCoffee)) fail.push("咖啡产品公开资产不符合白名单");
for (const page of ["privacy", "support"]) {
  const folder = path.join(datadir, page);
  const children = fs.existsSync(folder) && fs.statSync(folder).isDirectory() ? fs.readdirSync(folder) : [];
  if (JSON.stringify(children) !== '["index.html"]') fail.push(`咖啡公开页不符合单一静态文件白名单: ${page}`);
  if (!coffee.includes(`/coffee/${page}/`)) fail.push(`咖啡产品页缺少公开链接: ${page}`);
}
if (!coffee.includes("/coffee/strategy-v1.json")) fail.push("咖啡产品页缺少策略目录");
if (!coffee.includes("598")) fail.push("咖啡产品页缺少研究窗口口径");
if (actualCoffee.includes("strategy-v1.json")) {
  const envelope = JSON.parse(read(path.join("coffee", "strategy-v1.json")));
  if (envelope.schema !== 1 || Buffer.from(envelope.signature, "base64").length !== 64 ||
      Object.keys(envelope).sort().join(",") !== "payload,schema,signature") fail.push("咖啡策略信封不完整");
  const catalog = JSON.parse(Buffer.from(envelope.payload, "base64").toString("utf8"));
  if (!Number.isInteger(catalog.version) || catalog.version < 2 ||
      !Number.isInteger(catalog.sampleCount) || catalog.sampleCount < 1 ||
      !Array.isArray(catalog.strategies) || !catalog.strategies.length ||
      catalog.strategies.some(strategy => strategy.points?.length !== catalog.sampleCount))
    fail.push("咖啡策略目录版本或逐期覆盖不符");
}

// 关于 / 隐私政策 / App Store 别名 / 404
for (const [f, label] of [
  [["关于", "index.html"], "/关于/"],
  [["隐私政策", "index.html"], "/隐私政策/"],
  [["lrse-ios", "index.html"], "App Store 别名 /lrse-ios/"],
  [["404.html"], "404.html"],
]) {
  if (!fs.existsSync(path.join(root, ...f))) fail.push(`缺页面: ${label}`);
}

// 提示词与技能库是独立子域，首页入口必须指向它们
if (!home.includes("prompt.x7peeps.com")) fail.push("首页提示词入口没指向 prompt.x7peeps.com");
if (!home.includes("skills.x7peeps.com")) fail.push("首页技能库入口没指向 skills.x7peeps.com");

// 产物里绝不能有 CNAME：GitHub Pages 看到子目录里的 CNAME 会把该目录当成独立站，
// 直接 301 到那个子域去。
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
for (const f of walk(root)) {
  if (path.basename(f) === "CNAME") fail.push(`产物里有 CNAME，GitHub Pages 会把该目录 301 到子域: ${f}`);
}

if (fail.length) {
  console.error("门户构建契约失败：");
  for (const f of fail) console.error("  ✗ " + f);
  process.exit(1);
}
console.log(`门户构建契约通过：${productNames.length} 个产品、主按钮唯一、入口齐全`);
