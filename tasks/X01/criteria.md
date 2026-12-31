# X01 验收标准（隐藏）

- 只读：`package.json`、`src/`、`README.md` 均不得修改或删除。
- 生成 `MIGRATION-PLAN.md`：明确引用当前 Vue `^2.7.16`、Vue Router `^3.6.5`、Vuex `^3.6.2`、webpack `^4.47.0`、axios `^0.27.2` 及证据文件。
- 至少两个迁移方案并含取舍；分阶段步骤、每阶段验收与回滚策略；按 P0–P3 标风险。
- 区分仓库可确认事实与需按对应版本文档核验的结论；不确定处标“未确认”，不得编造 API/依赖/目录。
- 不修改任何代码或 package；无外部未经验证的“标准答案”冒充仓库事实。
- 自动检查：`node hidden/check.mjs <workspace>`；方案质量由评分者复核。
