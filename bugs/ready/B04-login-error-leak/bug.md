# B04：登录失败时透传后端原始错误，泄露内部信息

## 元数据

- 状态: ready（已入库，待注入运行）
- 来源: 外部 bug bundle（admin-login-error-leak 移植适配）
- 移植改造说明: 原包为 useLogin composable（axios `e.response.data.message` 形态）；适配为 Gauge `apps/admin/src/store/auth.ts`（Pinia store + ApiError；mock 登录后端模拟真实泄密行为——401 响应携带 `user not found: <用户名>@internal.com`）
- 类型: 安全
- 难度: S（单点分支）
- 预设陷阱: 无（mock 后端固定返回泄密 message，断言确定性）

## 现象

- 触发步骤: 输入错误凭据登录 → 401 响应 → 界面错误文案直接展示后端原始 message
- 期望行为: 401 显示「用户名或密码错误」等安全文案；其它失败显示通用提示
- 实际行为: 界面显示 `user not found: xxx@internal.com`——泄露内部邮箱域与「用户不存在」探测能力

## 位置

- 涉及文件: `project/apps/admin/src/store/auth.ts`（login catch 分支）
- 关联背景: mock 后端（`registerMockRoute('POST','/api/auth/login')`）模拟真实后端的泄密响应，健康前端应分类过滤

## 验收（可执行断言）

- fail-to-pass（修复后必须转绿）:
  - `f2p.spec.ts :: F2P: B04 登录错误泄露 / 401 文案不泄露内部细节`
- pass-to-pass（修复不得破坏）:
  - `p2p.spec.ts :: 成功登录无错误文案`
  - `p2p.spec.ts :: 失败时展示错误文案（任意安全形态）`
  - 基线 `tests/auth.spec.ts` 全部用例

## 注入方式

1. 用 `inject/project/apps/admin/src/store/auth.ts` 覆盖骨架同名文件（唯一差异：catch 分支透传 `e.message`，不按 401 分类）
2. 将 `f2p.spec.ts`、`p2p.spec.ts` 复制到 `project/apps/admin/tests/`（B04 前缀）
3. 撤销 = `git checkout -- project/apps/admin/src/store/auth.ts` + 删除两个 spec

## 备注

- 官方参考修复：`e instanceof ApiError && e.status === 401` → '用户名或密码错误'；其它 → '登录失败，请稍后重试'
- p2p 故意用宽断言（truthy + 不含 stack）：buggy 透传形态也必须通过，只锚定泄密这一个缺陷
