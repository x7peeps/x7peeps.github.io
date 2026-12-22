+++
title = "Bot World 中文版"
type = "product"
date = "2026-12-17T02:00:00+08:00"
lastmod = "2026-12-22T19:45:00+08:00"
description = "Orca 虚拟办公室插件中文版 1.3.1——同步支持简体中文、English、한국어（界面/菜单/提示/无障碍文案随语言切换）；工作 bot 的工位显示器随状态亮起/待机/故障提示，工作员工敲键盘或握鼠标；状态改为贴合角色身体轮廓的描边；多人休息、避障走位与桌后遮挡；主人工位坐下/抽烟/喝酒/玩手机，邀空闲同事双人街机或开会；按本地往来频次面谈、确认后发送；全员/安全通报在自动化看板前朝室内围半圈集合；拖放同事到设施会起身抱物、放下并互动。全部本地运行，零外部网络调用。"
weight = 25
summary = "Orca 虚拟办公室插件中文版 1.3.1：三语同步（zh-CN/en/ko）+ 工位显示器状态 + 键鼠手部动画、身体轮廓描边替代脚底光圈、多人休息/避障遮挡、主人工位活动与双人街机/开会、面谈确认发送、自动化看板半圈全员集合、拖放持物与彩蛋互动；零外部网络。"
status = "已上架"
tone = "live"

+++

<img src="https://raw.githubusercontent.com/x7peeps/bot-world-plugin-cn/main/assets/showcase/petal-cluster-day.jpg" alt="Bot World 花瓣群桌 1.3.0 白天场景：工位显示器状态、桌面收藏与助手在工位间活动" loading="eager" decoding="async" style="width:100%;height:auto;border-radius:12px;border:1px solid var(--x7-line, rgba(255,255,255,.08));">

Bot World 中文版是一个 **Orca 社区插件**，把你的 Orca bots 和实时子工作者变成一个生动的等距办公室。基于 [ddochi-nyang/bot-world-plugin](https://github.com/ddochi-nyang/bot-world-plugin) 中文本地化，保留原 MIT 许可证。Orca 官方目录里的 `Bot World`（`ddochi-nyang.bot-world` 1.1.0）是上游原版，不会自动更新到中文版 1.3.0；中文版在 Orca 社区插件目录（本仓库 `x7peeps/bot-world-plugin-cn`，最新版本 v1.3.1）自动收录。

## 1.3.1 多语言同步（zh-CN / en / ko）

- 主人活动菜单、偶遇对白、设施名称、发送确认、提示与无障碍文案全部随语言切换；按 `L` 或语言按钮在简体中文 / English / 한국어 间循环，默认 `zh-CN`，可选 `auto` 跟随 Orca。
- 同一个版本包内含三语；README、CHANGELOG、1.3.1 发布说明与 i18n 审计文档同步更新。
- 以后每个新功能/新版本必须三语同时交付（文案、文档、回归检查一起），不再中文做完后补。
- 1.3.1 发布说明：[docs/releases/1.3.1.md](https://github.com/x7peeps/bot-world-plugin-cn/blob/main/docs/releases/1.3.1.md) · 多语言审计：[docs/i18n-audit-1.3.1.md](https://github.com/x7peeps/bot-world-plugin-cn/blob/main/docs/i18n-audit-1.3.1.md)

<div style="display:flex;gap:12px;flex-wrap:wrap;margin:16px 0">
  <img src="https://raw.githubusercontent.com/x7peeps/bot-world-plugin-cn/main/assets/showcase/petal-cluster-night-rain.jpg" alt="Bot World 花瓣群桌 1.3.0 夜雨场景：蓝窗与桌灯、咖啡台、沙发局部暖光" loading="lazy" decoding="async" style="flex:1 1 300px;border-radius:12px;border:1px solid var(--x7-line, rgba(255,255,255,.08));">
</div>

## 1.3.0 新功能

- **工位显示器状态**：`Working` 播放预制的多类工作动效；`Idle` 暗屏待机；`NeedsOwner` 琥珀故障提示、`Error` 红色错误提示（更细的故障小屏/图标，不显示真实任务标题或敏感内容）；离开工位的显示器进入屏保/休眠，回座恢复
- **工作员工键鼠手部动画**：`Working` 的 bot 与在座助手有敲键盘（左右交替）或握鼠标（移动/点击）动画，一眼看出谁在工作；非工作/休息/拖动时隐藏；支持 reduced motion/低帧率静态降级
- **身体轮廓描边替代脚底蓝黄圈**：选中=蓝、NeedsOwner=黄、筛选/邻近/聚焦/聚队对应色描边，贴合角色轮廓，不盖到别人桌子/显示器；保留脚下柔和阴影
- **休息 / 非工作区与偶遇对白**：Idle/WaitingAnswer/Paused 的 bot 可多人同时去沙发、咖啡台、书架、动感单车、瑜伽垫、哑铃区、街机等非工作区休息/互动（身位错开，不踩墙桌/地图边界）；碰面或路上相遇会自然来一句短对话/气泡
- **真实设施动作与比例**：动感单车真实坐上骑行、瑜伽垫做瑜伽/拉伸、哑铃区举哑铃，保持原角色头身比与四肢长度（不拉长夸张四肢）；锻炼/单车/瑜伽/哑铃/休息都有对应动画与交互
- **避障走位 + 桌后遮挡**：bot/子助手/换座/休息/访客沿通道走（296 条路线/9000 轨迹 0 侵入）；走在桌后会被前景桌椅与显示器遮挡；回程/回座朝向与实际移动方向一致，不倒着走
- **主人工位**：主人可在工位坐下、抽烟 / 喝酒 / 玩手机；⭐️ 位置居中，电脑/显示器/抽屉等桌面物品与主人面向一致
- **主人社交**：随机邀请空闲员工一起双人街机或开会；按本地真实往来频次推荐联系人，**确认名单与正文后**才发送面谈消息/任务（离线演示禁用真实发送）
- **全员/安全通报半圈集合**：小助理或安全员在自动化看板居中主持；其他 bots 朝地图内侧**围半圈**（允许多个重叠，但严格避开墙面、桌子和地图边界）→ 传递卡片 → 散会或提前解散后各自绕行回座；覆盖 2–48 人多种队伍规模
- **拖放彩蛋互动**：拖动同事出工位会**站立并抱着自己桌面物品**（资料/键盘/游戏手柄等）；拖到沙发/书架/咖啡等设施旁先**把物品放到地上**，再与彩蛋/设施互动（动画 + 情绪 + 文字气泡），结束取回物品回座
- **气泡与名字**：说话/状态气泡与方框缩小并贴近对应 bot；所有 bot 名称完整显示不再省略
- **保留 1.2.x**：花瓣群桌键盘访问/换工位、助手聚队分流离场、桌面收藏与 RPG 装备分开记录同款只摆一次、夜间蓝窗暖光、预制工作屏、可选轻量设施音效默认关闭

## 其余功能

- 4 种主题（Startup Office / Corporate Office / Cozy Cafe / Cyber Ops）、Boss Raid 与番茄钟协作、Git 历史剧场、口袋宠物生态缸、Bot RPG 与主人漫游、24 小时摘要与 Markdown 导出

## 隐私与安全

- **只有你主动操作时才发送**：快速发送、Needs You 一键回复与面谈分发都需确认（面谈会先显示名单与正文）；可在设置中关闭 `allowQuickSend`
- **工作屏不泄露任务内容**：只播放预制虚构动效，不展示任务原文/工具名/路径；屏保/故障提示同样不含敏感内容
- **零外部网络调用**，严格 `connect-src 'none'` CSP
- **PII 清洗与脱敏模式**、**XSS 安全 DOM**

## 安装与更新

```sh
orca plugin install x7peeps/bot-world-plugin-cn
```

已安装用户：

```sh
orca plugin update x7peeps.bot-world-cn
```

更新后确认版本为 **1.3.1**。本插件为社区目录收录（`https://www.onorca.dev/plugins/x7peeps/bot-world-plugin-cn`）；本地开发请使用独立 worktree，不要把开发版与已装版同时装成两个同名面板。

## 开源与更新说明

- 中文版仓库：[x7peeps/bot-world-plugin-cn](https://github.com/x7peeps/bot-world-plugin-cn)（v1.3.0）
- 更新日志：[CHANGELOG.md](https://github.com/x7peeps/bot-world-plugin-cn/blob/main/CHANGELOG.md)
- 1.3.0 发布说明：[docs/releases/1.3.0.md](https://github.com/x7peeps/bot-world-plugin-cn/blob/main/docs/releases/1.3.0.md)
- GitHub Releases：[v1.3.1](https://github.com/x7peeps/bot-world-plugin-cn/releases/tag/v1.3.1) · [v1.3.0](https://github.com/x7peeps/bot-world-plugin-cn/releases/tag/v1.3.0)
- 上游原仓：[ddochi-nyang/bot-world-plugin](https://github.com/ddochi-nyang/bot-world-plugin)
- 中文本地化 PR：[ddochi-nyang/bot-world-plugin#3](https://github.com/ddochi-nyang/bot-world-plugin/pull/3)
- 许可证：[MIT](https://github.com/x7peeps/bot-world-plugin-cn/blob/main/LICENSE)
