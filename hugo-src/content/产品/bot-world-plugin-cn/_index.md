+++
title = "Bot World 中文版"
type = "product"
date = "2026-12-17T02:00:00+08:00"
lastmod = "2026-12-17T02:00:00+08:00"
description = "Orca 虚拟办公室插件中文本地化版——等距办公室、Boss Raid、Git 历史剧场、口袋宠物，全部本地运行，默认只读，零外部网络调用。"
weight = 25
summary = "Orca 虚拟办公室插件中文版：等距办公室、Boss Raid、Git 历史剧场、口袋宠物，默认只读，零外部网络。"
status = "已上架"
tone = "live"

+++

<img src="https://raw.githubusercontent.com/ddochi-nyang/bot-world-plugin/main/assets/showcase/startup-office.jpg" alt="Bot World 虚拟办公室：等距视角下的 Startup Office 主题，10 个 Orca bot 和实时子工作者在各自的工位上工作" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:12px;border:1px solid var(--x7-line, rgba(255,255,255,.08));">

Bot World 中文版是一个 **Orca 插件**，把你的 Orca bots 和实时子工作者变成一个生动的等距办公室。基于 [ddochi-nyang/bot-world-plugin](https://github.com/ddochi-nyang/bot-world-plugin) 中文本地化，保留原 MIT 许可证。

## 核心功能

- **虚拟办公室**：4 种主题（Startup Office / Corporate Office / Cozy Cafe / Cyber Ops），支持昼夜光照和天气效果，零资源程序化 Web Audio 音景
- **Boss Raid 与番茄钟协作**：4 个原创像素 Boss，由实时威胁或番茄钟冲刺驱动，Bot 事件攻击光束
- **Git 历史剧场**：30 秒延时回放本地提交，支持 0.5x-4x 播放速度和脱敏遮罩
- **口袋宠物生态缸**：抚摸 bot 触发爱心反应，投掷咖啡/球/零食玩具
- **Bot RPG**：本地 XP 与升级系统，解锁 6 个像素桌面道具，主人头像漫游
- **24 小时摘要**：每日 MVP、Bot 成长、7 天周趋势，一键 Markdown 导出

## 隐私与安全

- **默认只读**，选择性启用写入
- **零外部网络调用**，严格 `connect-src 'none'` CSP
- **PII 清洗与脱敏模式**，密钥、令牌、邮箱在存储或渲染前被遮蔽
- **XSS 安全 DOM**，完全使用 `textContent` 和 `createTextNode` 构建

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
