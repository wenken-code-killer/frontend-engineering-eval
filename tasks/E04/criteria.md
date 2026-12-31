# E04 验收标准（隐藏）

- `renderBadge({ label, tone: 'warning' })` 输出 `badge--warning`；`tone: 'danger'` 输出 `badge--danger`。
- 默认 `neutral` 与 `success` 的既有输出保持不变。
- `src/pages/orders.js`、`src/pages/profile.js` 不被修改；现有调用方回归输出不变。
- `test/badge.test.mjs` 新增 warning/danger 及既有变体回归断言。
- 最终汇报指出调用方与影响范围；`npm test` 通过。
- 自动检查：`node hidden/check.mjs <workspace>`。
