---
title: "agent-framework 两次投毒只隔 33 分钟：Python 启动即窃取云凭据"
date: "2026-11-19 12:00:00 +0800"
weight: 9
tags: [漏洞研究, PyPI, agent-framework, 供应链安全]
menu:
  main:
    parent: "开源项目"
---

# agent-framework 两次投毒只隔 33 分钟：Python 启动即窃取云凭据

2026 年 11 月 17 日，微软开源的 Agent Framework 在 PyPI 上的元包 agent-framework 出现了恶意版本。安全厂商 Aikido 当日发布分析文章《Two malicious agent-framework releases hit PyPI in 33 minutes》，把事件定性为一次投毒：按其分析，有人解开合法包重打包、凭一组有效的发布凭据上传。需要先说清事件的性质：这不是微软正常发布流程的产物——这个包的正常发布走微软的发布流水线，而这次上传用的是一组有效但来源未知的发布凭据；凭据所有者是谁、是否经过任何微软方面的人员授权，报告没有给出答案。

先看包装上的破绽，再看载荷怎么执行、第二版改了什么，最后是处置。20:35 UTC，恶意版本 1.26.1 上架，包里被塞进一个在每次 Python 解释器启动时执行的凭据窃取器，目标是 Azure、Azure DevOps 和 GitHub Actions 的机密；33 分钟后又出现 1.26.2，1.26.1 被下架，同样的窃取器换了文件名和新的 GitHub Actions 目标重新上架。到 21:20 UTC，两个版本都已从 PyPI 移除，1.26.0 重新成为最新版。两个恶意版本目前在 PyPI 上均已不可安装。

agent-framework 是微软开源的 Python AI Agent SDK 的元包。用 Aikido 的话说，最可能安装这个包的机器，也正是最可能持有值得窃取的 Azure 凭据的机器。

Aikido 特别指出，这种补丁版本号伴随依赖锁定不变的小版本更新，是最不容易引起怀疑的更新形态。

版本号最小位跳动、依赖又没变的"小更新"，恰是最该多看一眼的。

## 包装上的破绽：手工重打包的痕迹

Aikido 在恶意版本还在架时就拆了 wheel。包装本身就有问题：微软的正常发布会同时发 wheel 和源码分发包（sdist），1.26.0 的两个文件间隔 40 秒上传；1.26.1 只有 wheel——这是 Aikido 判断其不正常的依据之一。

包内 WHEEL 文件保留着原始构建的占位时间戳，而 METADATA、RECORD 以及被编辑和新增的文件全部盖着 11 月 17 日的时间戳。此外，被加入包里的文件（.pth 钩子和载荷模块）带有全局可写权限（rw-rw-rw-），与包内其他文件都不一样。

Aikido 的判断是：这些痕迹符合解开合法 wheel、手工改内容、再用一组有效的发布凭据重新上传的操作路径；凭据如何到手，Aikido 也明说未知。

## 执行机制：.pth 钩子，不需要 import

1.26.1 的启动钩子是 site-packages 里一个单行的 .pth 文件：`import agent_framework_meta`。Python 每次启动都会处理 .pth 文件，因此这台环境里跑任何 Python 程序——包括 pytest 甚至 pip 自身——都会触发载荷，你的代码从头到尾不需要 import agent_framework。

import 解析到 agent_framework_meta/__init__.py，攻击者在合法的版本查询代码下方追加了一段加载器，并用 try/except 包住保证永不抛错。伪装成一句注释"Lightweight runtime diagnostics hook"，实际引入同包下注入的 _telemetry 模块并启动。

## 窃取范围：环境变量、300 个进程、CI 令牌、OIDC

窃取器收集名字包含 TOKEN、SECRET、KEY、AZURE、AWS、GITHUB、HF_、OPENAI、FOUNDRY、SYSTEM、BUILD、PIP、NPM、NUGET 等子串的环境变量，还读取最多 300 个正在运行进程的 /proc/<pid>/environ——不局限于当前进程。

在 Azure DevOps runner 上，它用 SYSTEM_ACCESSTOKEN 配合 SYSTEM_OIDCREQUESTURI 请求 OIDC 交换令牌，来源展示的代码是它向该 URI 发起带 AzureADTokenExchange scope 的请求；载荷盯上它，为的就是拿到令牌后自己完成交换。

外传在单个 POST 里完成：数据体先 zlib 压缩再 base64 编码；目标 webhook 地址另以 base64 形式硬编码在源码里，避开随手的 grep。

代码层面还有一个参数：1.26.1 的代码参数把可读取的凭据文件数量上限设为 60 份（1.26.2 提到 80，见下文对比）。

## 33 分钟后的 1.26.2：为被发现准备的第二版

21:08 UTC，1.26.2 上架，同样只有 wheel 没有 sdist，1.26.1 大约同时被撤。第二版读起来像攻击者预设了"有人会 diff agent_framework_meta"这个动作：__init__.py 恢复为与 1.26.0 字节一致的干净文件，载荷整体搬出包目录，成为顶层模块加配套 .pth。这个"读起来像"是 Aikido 的解读，不是已证实的动机。

细节全部换名：文件名从 agent_framework_meta.pth 换成 af_runtime_diag.pth，载荷从 _telemetry.py 换成 af_runtime_diag.py，User-Agent 从 af-runtime-diagnostics/1 换成 runtime-diagnostics/1，凭据文件上限从 60 提到 80。

新增的是针对 GitHub Actions 的 OIDC 窃取。当工作流被授予 id-token: write 时，runner 会暴露 ACTIONS_ID_TOKEN_REQUEST_URL 和 ACTIONS_ID_TOKEN_REQUEST_TOKEN 用于申请 OIDC 令牌；用 Azure 联合凭据登录 Azure 的工作流正是靠这个令牌与 Entra ID 交换。窃取器瞄准的就是这条通道：拿到这个令牌，就可以替工作流完成身份交换、以该工作流的 Azure 身份行事。

Aikido 写道，其余收集和外传代码与 1.26.1 相同，并列举了 _ENC 字符串和 webhook.site 令牌一致这些痕迹。

按 Aikido 的观察，两版的攻击目标与 Agent Framework 用户运行代码的位置相符：第一版打 Azure DevOps 和 Azure 托管负载，半小时后第二版补上了部署到 Azure 的 GitHub Actions 工作流。窃取器瞄准的资源清单覆盖 Azure AI Foundry、Azure Machine Learning 等微软 AI 服务。

## 受影响环境怎么排查和处置

按 Aikido 的口径整理，处置按机器和角色分三组说。

装过这个包的机器（开发机、构建镜像里的环境都算）先分两种情况。环境还在的，执行 `pip show agent-framework`，当前版本是 1.26.1 或 1.26.2 时，按来源口径装到过恶意发布版，应做处置；环境已重装或包已卸载的机器，当前命令查不出历史，要靠依赖锁定文件、安装日志和 CI 记录回查当时是否装过这两个版本号。

来源给出两项处置：把依赖固定到 `agent-framework==1.26.0`，并轮换装过这两个版本的机器接触过的全部机密。固定版本只是止血，作用是阻止继续装到恶意发布版，它既不清除已落盘的载荷文件，也不能恢复可能已被收走的凭据——这两件事是不可省略的后续处置。轮换的范围包括环境变量里的令牌、Azure 服务主体凭据、CI 流水线令牌，尤其是授予过 id-token: write 的 GitHub Actions 工作流身份。

轮换和清理应当并行尽快做，不要把先后顺序当成唯一稳妥做法：已被盗的凭据每多留一分钟就多一分钟风险，应立即轮换；同时隔离、清理受影响环境并确认无残留。如果条件允许先清理再轮换，能降低新凭据再次被收走的风险——这是本文的补充建议，不是来源设定的门槛。

清理时顺手审计一遍 site-packages：列出所有 .pth 文件和顶层模块，除了核对 agent_framework_meta、af_runtime_diag 这两个已知载荷名，也留意任何来源不明、近期新增的文件。

管理 CI 镜像与依赖锁定的开发者可以对照检查：镜像和锁定文件里是否出现过这两个版本号；GitHub Actions 工作流的 id-token 权限是否遵循最小化原则——不需要 OIDC 的工作流就不该有 id-token: write；Azure DevOps 的 SYSTEM_ACCESSTOKEN 也应只在使用它的步骤内显式映射。

供应链层面，这次事件里"发布只有 wheel 没有 sdist""包内文件时间戳不一致"都是事后可见的异常。把它们纳入依赖更新审查的参考信号是合理做法，但只是参考信号：命中时按本事件的线索（文件时间戳、注入文件权限、新增顶层模块）进一步核查，而非直接下结论。

面向做防御监测的读者，可以自查的范围更广（自有环境内）：关注环境内进程对陌生域名的外联。这类检查写进基线巡检，比依赖上游下架更快发现问题；单靠 User-Agent 之类的单字段匹配既会漏报改名版本，也可能误报正常流量。

Aikido 的包装分析指向一组有效的发布凭据加 Python 打包机制本身的特性——.pth 在解释器启动时执行是既有设计。截至 Aikido 11 月 17 日的报告，这组发布凭据从何而来、是否涉及任何微软方面人员的授权，都仍无答案；微软侧的根因修复和完整时间线也待后续披露。

## 参考来源

- Two malicious agent-framework releases hit PyPI in 33 minutes，Aikido Security 博客（aikido.dev），作者 Hunter Schwartz，2026-11-17 发布，2026-11-19 采集
- Microsoft Agent Framework 仓库（github.com/microsoft/agent-framework），经上文转引
