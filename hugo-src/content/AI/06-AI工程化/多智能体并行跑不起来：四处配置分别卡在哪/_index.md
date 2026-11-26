---
title: "多智能体并行跑不起来：四处配置分别卡在哪"
date: "2026-11-26 12:00:00 +0800"
weight: 9
tags: ["AI", "多智能体", "配置", "Agent"]
menu:
  main:
    parent: "AI工程化"
---

# 多智能体并行跑不起来：四个配置项分别影响了什么

你配好了多角色审议、建了 8 个 profile 实体、启用了框架自带的 delegation 编排目录，子代理列表里却从来只有一层。一次本机架构审计查出了多类问题，本文先处理其中四处配置状态：派发深度被设为 1，子代理展示开关处于关闭状态，并行回传开关处于关闭状态，MoA 预设中的两个 provider 在本机不可用。这四项影响的环节并不相同——派发深度直接限制二次派发，展示开关影响可见性，回传开关影响结果呈现方式，MoA 可用性影响该预设能否调用。审计中另外几类问题（profile 没有调用入口、审议门禁缺少策略挂载点）留到后文单独说明。

先说清楚性质：这是一次在授权范围内进行的本机自检与修复，没有外部请求参与，不涉及入侵。这里要解释的只有一个问题：为什么已经存在多代理架构，实际运行仍停留在单层。

## 四项配置各自影响哪个环节

Hermes 框架里对应这些能力的实现位置分别是：独立审稿子代理在 `agent/review_engine.py`，多模型参考审议在 `agent/moa_loop.py`，并行子代理由 `delegate_task` 工具发起，插拔编排由 `plugins/delegation/` 提供。本机审计发现的四处配置状态，与这四个入口是否真正生效直接相关：

| 配置项 | 本机原状态 | 影响环节 |
|---|---|---|
| `delegation.max_spawn_depth` | `1`，官方默认为 `2` | 限制二次派发：深度为 1 时第一层子代理无法再派人，是否成为 leaf 还取决于 orchestrator 开关 |
| `sessions.show_subagents` | `false` | 只影响可见性：子代理不进入会话列表 |
| `delegation.independent_completions` | `false` | 关闭了并行结果的独立回传 |
| MoA preset | 两个 provider 不可用 | 阻断原 MoA 预设的按样使用 |

其中，MoA preset 后两项的官方默认值没有出现在本次审计记录中，因此这里不补充默认值。

派发深度的判定逻辑在 delegate 工具源码里：

```python
child_depth = getattr(parent_agent, "_delegate_depth", 0) + 1
max_spawn = _get_max_spawn_depth()
effective_role = "orchestrator" if _get_orchestrator_enabled() and child_depth < max_spawn else "leaf"
```

按上面的判定式，`max_spawn_depth=1` 时第一层子代理的 `child_depth` 已经等于上限，`effective_role` 不再是 orchestrator；本次审计记录到的是 leaf 角色，无法继续派发。也就是说，第一层子代理不能继续二次派发，审议员角色本身不能再往下派人。

审计还发现，8 个 profile 已建成 bot 实体，但没有调用入口。它们因此处于“建好但没接电”的状态，不能仅凭 profile 存在就视为已经接入运行链路。框架自带的 `plugins/delegation/` 编排目录与官方 advanced-delegation 插件是两件事；本次记录里后者尚未安装。

## 四处修复怎样验证

![本机配置读回与 MoA 预设实测输出](/multi-agent-config-readback/src_config_readback.png)

*图：本机执行配置读取与 `hermes moa list` 的输出，记录日期 2026-11-23。*

修改前，配置已经按原因和时间戳备份，以便回滚。修复结果如下：

| 配置项 | 改前 | 改后 |
|---|---|---|
| `delegation.max_spawn_depth` | `1` | `2` |
| `sessions.show_subagents` | `false` | `true` |
| `delegation.independent_completions` | `false` | `true`，让并行任务各自独立回传 |
| MoA preset | 两个 provider 不可用 | 换成候选端点可达的异构模型（预设已替换，不等于 MoA 审议任务实际跑通） |

本轮通过逐个 HTTP 请求检查候选端点的可达性，记录各模型返回的状态码：

| 槽位 | 修复前 | 修复后（HTTP 200） |
|---|---|---|
| ref 1 | `openai-codex/gpt-5.5` | `magpie/codex/gpt-6.2-sol`（OpenAI 系） |
| ref 2 | `zai/glm-5.3-flash` | `magpie/auto/glm-5.3`（智谱 GLM 系） |
| ref 3 | — | `magpie/auto/MiniMax-M3`（MiniMax 系） |
| 聚合器 | `zai/glm-5.3` | `magpie/codex/gpt-6.2-sol` |

修复配置时实测排除的模型包括：`auto/qwen3.8-flash` 和 `auto/deepseek-v4-pro` 返回 403，`zhipu/glm-5.3` 返回 429。

验证时可以用下面的命令读取配置和 MoA preset：

```bash
grep -nE "max_spawn_depth|independent_completions|show_subagents" "$HERMES_CONFIG"
hermes moa list
```

本轮读回结果是：配置中没有明文 `api_key`，密钥仍以 `${ENV_VAR}` 占位符保存；相对备份有 6 处差异，均为本次有意修改；配置版本为 52；`hermes moa list` 正确读回 MoA preset。

## 写回配置时，先防住密钥占位符被展开

第一次修改 MoA 时，本轮采用的是「配置加载器读取 + 原子写入写回」这一组合。这一次操作把 `${HERMES_GLM_CODING_KEY}` 等占位符展开成明文密钥，并把 DEFAULT_CONFIG 的 70 个默认值物化进配置文件。这份改动后来已从备份完整回滚。

能确认的只有这一次结果：来源没有说明该行为是这套工具的固定机制，也不清楚它由哪一步引起。因此后续修改改用 ruamel round-trip 读取原始 YAML，在不做环境变量展开的情况下重写，并在每次写入后检查文件里是否出现明文密钥。

对于准备照着操作的读者，备份也应先于修改：文件名带上原因和时间戳，并确认备份确实可用，再继续写回。

## 判断自己的并行是否被降级

排查要分开看三件事：会话列表里有没有出现子代理、派发深度配置允许几层、以及实际有没有发生二次派发调用。三者含义不同，列表里有显示并不等于派发能力已经生效。回传是否各自独立，则要看并行回传开关和实际返回内容。如果这几项对不上，可以先检查本机配置中的派发深度上限、并行回传开关、子代理展示开关和 MoA 模型状态。

这仍不是完整排障清单。另外，8 个 profile 缺少调用入口、审议门禁没有明确策略挂载点，这两项都已确认存在；而记录里从来没有多角色 swarm 任务，因此无法确认多角色链路是否工作。排查时应结合实际请求和调用记录确认运行链路，而不能只看配置文件里是否存在相应模块。

目前已经完成的是四处配置修改及配置层验证。还有两项待验证：若要让这 8 个 profile 参与流程，需确认并接入它们的调用入口；审议门禁也需要一个明确的策略挂载点，否则只是又一个没人调的钩子。目标架构是在意图分类和复杂度路由后并行派发，再经过多角色审议、门禁和输出。
