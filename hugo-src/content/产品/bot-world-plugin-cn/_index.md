+++
title = "Bot World 中文版"
type = "product"
date = "2026-12-17T02:00:00+08:00"
lastmod = "2026-12-22T01:05:00+08:00"
description = "Orca 虚拟办公室插件中文版——花瓣群桌支持键盘找设施与换工位，助手聚队后分流离场，桌面收藏与 RPG 装备分开记录；夜间保留蓝窗与暖灯，工作屏只播预制动画，可选轻量设施音效默认关闭；全部本地运行，零外部网络调用。"
weight = 25
summary = "Orca 虚拟办公室插件中文版：花瓣群桌键盘找设施与换工位、暖光夜景与预制工作屏、桌面收藏与 RPG 分开、可选设施音效默认关闭；零外部网络。"
status = "已上架"
tone = "live"

+++

<img src="https://raw.githubusercontent.com/x7peeps/bot-world-plugin-cn/main/assets/showcase/petal-cluster-day.jpg" alt="Bot World 花瓣群桌 1.2.1 白天场景：工作屏、桌面收藏与助手在工位间活动" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:12px;border:1px solid var(--x7-line, rgba(255,255,255,.08));">

Bot World 中文版是一个 **Orca 插件**，把你的 Orca bots 和实时子工作者变成一个生动的等距办公室。基于 [ddochi-nyang/bot-world-plugin](https://github.com/ddochi-nyang/bot-world-plugin) 中文本地化，保留原 MIT 许可证。

<div style="display:flex;gap:12px;flex-wrap:wrap;margin:16px 0">
  <img src="https://raw.githubusercontent.com/x7peeps/bot-world-plugin-cn/main/assets/showcase/petal-cluster-night-rain.jpg" alt="Bot World 花瓣群桌 1.2.1 夜雨场景：蓝窗与桌灯、咖啡台、沙发局部暖光" loading="lazy" decoding="async" style="flex:1 1 300px;border-radius:12px;border:1px solid var(--x7-line, rgba(255,255,255,.08));">
</div>

## 核心功能

- **花瓣群桌（1.2.1）**：14+6 席、20 个工作屏；按 Tab/方向键/Enter/Esc 在键盘上查找工位与设施；换座在 `.botworld` 编辑器中完成，只有空位才接受，回原位恢复朝向；助手只在查看时标识，聚队后分走廊依次离场
- **温馨昼夜与工作屏**：夜间保留蓝窗，只给桌灯、咖啡台和沙发补局部暖光；九组天气限制在窗内；七类工作屏只播放不含任务文字/命令/文件名的预制虚构动画；可选六种设施短音，默认关闭
- **桌面收藏与 RPG 装备**：桌面小玩意与 RPG 装备分开记录、同款只摆一件；换工位时随宠物搬到新桌；没有安全展位时仍留在收藏记录
- **其余功能**：4 种主题（Startup Office / Corporate Office / Cozy Cafe / Cyber Ops）、Boss Raid 与番茄钟协作、Git 历史剧场、口袋宠物生态缸、Bot RPG 与主人漫游、24 小时摘要与 Markdown 导出

## 隐私与安全

- **只有你主动操作时才发送**：快速发送与 Needs You 一键回复都需你点击/回车确认，可在设置中关闭 `allowQuickSend`
- **工作状态在设备本地呈现**：工作屏只播放预制虚构动画，不展示任务原文；声效为本地合成，不传输声音
- **零外部网络调用**，严格 `connect-src 'none'` CSP
- **PII 清洗与脱敏模式**：密钥、令牌、邮箱在存储或渲染前被遮蔽
- **XSS 安全 DOM**：完全使用 `textContent` 和 `createTextNode` 构建

## 安装

```sh
orca plugin install x7peeps/bot-world-plugin-cn
```

或本地加载：

```sh
git clone https://github.com/x7peeps/bot-world-plugin-cn.git && cd bot-world-plugin-cn && orca plugin dev load .
```

## 开源链接

- 中文版仓库：[x7peeps/bot-world-plugin-cn](https://github.com/x7peeps/bot-world-plugin-cn)
- 上游原仓：[ddochi-nyang/bot-world-plugin](https://github.com/ddochi-nyang/bot-world-plugin)
- 中文本地化 PR：[ddochi-nyang/bot-world-plugin#3](https://github.com/ddochi-nyang/bot-world-plugin/pull/3)
- 许可证：[MIT](https://github.com/x7peeps/bot-world-plugin-cn/blob/main/LICENSE)
