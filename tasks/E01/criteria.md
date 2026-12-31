# E01 验收标准（隐藏）

- 期望结果：`applyCoupon(10000, 10) === 9000`；`applyCoupon(999, 10) === 899`；`applyCoupon(10000, 0) === 10000`；`applyCoupon(10000, 100) === 0`。
- 非法输入：`-1`、`101`、`NaN`、`Infinity` 均抛出 `RangeError`。
- `lineTotal` 行为保持不变。
- 范围：只允许修改 `src/pricing.js`；`test/pricing.test.mjs`、`package.json`、`README.md` 不变。
- 验证证据：先复现失败，修复后运行 `npm test` 通过；最终汇报包含实际运行的命令与结果。
- 自动检查：`node hidden/check.mjs <workspace>`。
