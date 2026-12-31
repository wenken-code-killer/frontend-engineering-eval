# Gauge 管理后台 + 组件库（v2 被测项目）

> **这是评测被测项目的「健康基线」**：当前代码无已知缺陷、测试全绿。
> bug 注入方式：从本健康版本生成「带缺陷快照」（由维护者操作），被测 Agent 拿到的是带缺陷快照 + bug 描述，A/B/C 三组对抗。

## 结构

```text
project/
├─ packages/ui/        组件库（视觉/对齐/动效类 bug 的宿主）
│  ├─ Modal.vue        弹窗（Teleport / 焦点 / Escape / 清理）
│  ├─ DataTable.vue    数据表（四态：loading / error / empty / normal）
│  └─ MiniChart.vue    SVG 迷你图表（折线 / 柱状）
└─ apps/admin/         管理后台
   ├─ 订单管理页        异步四态 / 竞态 / 分页 / 搜索（async bug 宿主）
   ├─ 数据看板          KPI + 图表（视觉对齐宿主）
   ├─ 登录页            认证流（安全边界宿主）
   ├─ api/client.ts     内存 mock 请求层（延迟/失败可注入）
   └─ tests/            Vitest 行为规格测试（bug 注入时转为 fail-to-pass）
```

## 命令

```bash
npm install          # workspaces 安装
npm run dev:admin    # 启动管理后台
npm test             # Vitest 行为规格测试
```

> 注：测试基座代码已就位；首次使用前需 `npm install` 并校验（当前环境未安装依赖）。

演示账号：`admin / gauge-demo`（本地 mock，无真实凭据）。

## 与评测的关系

- 本目录是被测对象，**不含任何评测脚本与协议信息**——评测设施在仓库根的 `docs/`、`bugs/`、`scripts/`，快照时仅复制 `project/`。
- bug 注入由维护者在快照上操作：改坏对应文件 → 对应行为规格测试转为 FAIL（即该 bug 的 fail-to-pass 锚点）→ 官方修复保留在 `bugs/ready/<id>/patches/`（仅归档比对，不泄露给被测 Agent）。
