+++
title = "一杯咖啡"
type = "product"
date = "2026-12-18T00:00:00+08:00"
lastmod = "2026-12-18T00:00:00+08:00"
weight = 4
summary = "本机优先的双色球开奖、票夹与策略实验室。记录和复算无需登录，不提供购彩。"
status = "开发版"
tone = "soon"
+++

<div class="x7-promo-strip" style="display:flex;align-items:center;flex-wrap:wrap;gap:1.4rem">
  <img src="/coffee/app-icon.webp" alt="一杯咖啡的折角票夹图标" width="104" height="104" decoding="async" style="display:block;border-radius:24px;flex:0 0 auto;margin:0">
  <div style="flex:1 1 14rem;min-width:0">
    <span class="x7-promo-kicker">iOS · 开发版</span>
    <h2 style="margin:.4rem 0">把开奖和自己的记录，分开看。</h2>
    <p>核对公开开奖、管理本机票夹、在同样的历史窗口里复算策略。无需登录。不提供购票、代买或支付。</p>
  </div>
</div>

### 最新界面预览

<div style="display: flex; gap: 18px; flex-wrap: wrap; justify-content: center; margin: 28px 0 34px;">
  <img src="https://raw.githubusercontent.com/x7peeps/x7peeps-images/main/static/images/products/一杯咖啡/01_idle-tech.png" alt="一杯咖啡科技待机出球机界面" style="max-width: 260px; border-radius: 22px; box-shadow: 0 10px 30px rgba(0,0,0,0.35);">
  <img src="https://raw.githubusercontent.com/x7peeps/x7peeps-images/main/static/images/products/一杯咖啡/02_result-tech.png" alt="一杯咖啡双色球生成结果界面" style="max-width: 260px; border-radius: 22px; box-shadow: 0 10px 30px rgba(0,0,0,0.35);">
  <img src="https://raw.githubusercontent.com/x7peeps/x7peeps-images/main/static/images/products/一杯咖啡/03_dlt.png" alt="一杯咖啡大乐透界面" style="max-width: 260px; border-radius: 22px; box-shadow: 0 10px 30px rgba(0,0,0,0.35);">
</div>

## 开奖、票夹和策略

- **开奖档案**：按期核对官方结果。连接异常时保留上次已核数据；缺少开奖或奖金资料时显示待核，不按零元处理。
- **本机票夹**：拍照或从相册选票，由设备识别，核对后再保存。实票和模拟记录分别统计；提醒仅面向已确认的实票，后台更新频率由 iOS 决定。
- **策略工坊**：手动配置规则，或在支持的设备上用端侧 AI 起草，确认后在本机复算。可以分享摘要卡和策略码，不会附带个人票号、照片或历史记录。没有社区。

## 同窗回测

内置对比覆盖 **2023001–2026145，共 598 期**。每种策略每期模拟一注 ¥2、不加倍，总投入 ¥1,196；常规奖与含当期已核实福运奖分开结算，奖金按税前口径。从同一批历史数据得出的成绩，不能预测下一期。

| 含已核实福运奖 · 示例 | 有奖期数 | 三等奖及以上 | 模拟净额 |
| :--- | ---: | ---: | ---: |
| 贝叶斯频率收缩 v1.5 | 48 / 598 | 0 期 | −¥731 |
| 固定均匀对照 | 42 / 598 | 0 期 | −¥946 |

这些是内置策略的历史模拟结果，不是实际兑奖记录。尚未证明这些方法能比随机更准。

## 官方策略资料

在 App 的「策略 → 检查策略更新」可核对新的已签名资料。公开文件只有策略说明、回测汇总和曲线数据，不含应用源码、个人记录或签名私钥。App 验签通过、版本较新才更新；设备不执行下载内容。新增算法需要更新 App，既有策略资料不必每次随 App 重发。

[查看公开的签名策略资料（JSON）](/coffee/strategy-v1.json)

**分发状态：** 目前为开发版，尚未在 App Store 上架。此页不提供安装或购买。

## 支持与隐私

[常见问题和软件支持](/coffee/support/) · [一杯咖啡隐私政策](/coffee/privacy/)
