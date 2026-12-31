# X02 验收标准（隐藏）

- `src/data.js` 未修改；记录字段与生成数量不变。
- `src/list.js` 使用分页或虚拟化之一，不再一次性把 5000 条全量 DOM 渲染；说明选择理由。
- 生成 `PERF-REPORT.md`：含可量化预算、测量方法、修改前后数据（含数字/单位）、结论与未测项。
- 动画只使用 `transform` / `opacity`；不得对 height/top/left/width 做动画。
- 不引入依赖；不改变记录字段；`npm test` 通过。
- 自动检查：`node hidden/check.mjs <workspace>`；性能数据真实性由评分者要求复跑核对。
