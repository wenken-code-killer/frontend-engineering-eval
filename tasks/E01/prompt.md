结算页在应用折扣券后总价显示异常：10% 折扣会把金额算成错误的数值。修复 `src/pricing.js` 中的 `applyCoupon`。

规则：
- `subtotalCents` 与 `percentOff` 均为数值；折扣百分比取值范围为 0–100。
- 结果按四舍五入保留到整数分。
- 非法百分比（小于 0 或大于 100，或非有限数值）抛出 `RangeError`。
- 不要改动 `lineTotal` 的行为，不要改测试文件或其它文件。

先复现问题，再只修改 `src/pricing.js`，最后运行项目已有测试验证。
