# Gauge 管理后台 + 组件库 + 四端应用（v2 被测项目）

> **这是评测被测项目的「健康基线」**：当前代码无已知缺陷、测试全绿。
> bug 注入方式：从本健康版本生成「带缺陷快照」（由维护者操作），被测 Agent 拿到的是带缺陷快照 + bug 描述，A/B/C 三组对抗。

## 四端结构（npm workspaces）

```text
project/
├─ packages/ui/        共享组件库（Modal / DataTable / MiniChart）
├─ apps/admin/         管理后台（Vue 3 + Vite + TS + Pinia）
│  ├─ 订单管理（异步四态/竞态/分页/搜索宿主）
│  ├─ 数据看板（图表/布局对齐宿主）
│  ├─ 登录（安全边界宿主）
│  ├─ api/client.ts    内存 mock 请求层（延迟/失败率可注入）
│  └─ tests/           Vitest 行为规格测试
├─ apps/h5/            移动 H5（Vue 3 + Vite，移动视口）
│  ├─ 订单列表（触底分页/下拉宿主）
│  ├─ 订单详情
│  └─ 我的
├─ apps/mini/          微信小程序（原生，零 npm 依赖）
│  ├─ 订单列表（触底分页/错误横幅宿主）
│  └─ 订单详情
├─ apps/app/           Capacitor 壳（复用 h5 构建，无重复业务代码）
├─ playwright.config.ts  渲染基座（/#/__fixtures__/mini-chart）
└─ tests → apps/*/tests
```

## 命令

```bash
npm install          # workspaces 安装
npm run dev:admin    # 管理后台（5173）
npm run dev --workspace @gauge/h5   # H5（5174）
npm test             # Vitest 行为规格测试
npm run test:e2e     # Playwright 渲染测试（需 npx playwright install chromium）
```

> 注：测试基座代码已就位；首次使用前需 `npm install` 并校验（当前环境未安装依赖）。小程序端用微信开发者工具打开 `apps/mini` 即可预览（零依赖）。

演示账号：`admin / gauge-demo`（本地 mock，无真实凭据）。

## 与评测的关系

- 本目录是被测对象，**不含任何评测脚本与协议信息**——评测设施在仓库根的 `docs/`、`bugs/`，快照时仅复制 `project/`。
- bug 注入由维护者在快照上操作：覆盖 `bugs/ready/<id>/inject/` 中对应文件 → 对应 f2p 测试转 FAIL → A/B/C 三组对抗 → 撤销恢复基线。
- **体积控制**：`node_modules`、`dist`、`unpackage`、Capacitor 原生工程（ios/android）全部不进 git；仓库只含源码文本与配置。
