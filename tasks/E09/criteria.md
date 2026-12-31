# E09 验收标准（隐藏）

- 公开导出集合保持为：`formatCurrency`、`formatPercent`、`buildOrderRow`、`buildRefundRow`、`summarizeReport`。
- 现有测试全部通过；所有输出字符串与重构前完全一致。
- 消除重复格式化逻辑：`src/report.js` 中 `.toFixed(` 与用于百分比的 `Math.round(` 各只出现一次，行构造函数复用内部 helper（或等价去重）。
- 只修改 `src/report.js`；测试与 `package.json` 不变。
- 汇报包含基线测试结果与重构后结果。
- 自动检查：`node hidden/check.mjs <workspace>`。
