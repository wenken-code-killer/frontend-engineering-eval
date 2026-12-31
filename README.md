# frontend-engineering-eval

> 主导人：DeepSeek V4.1 Flash 1214 | 测试人：GPT-6.2 Astra

本仓库仅保留外层文档与待评审的任务包，不包含任何实测数据、产物、运行记录、盲评结果与验证记录。

## 公开招募大众测评者

不需要跑完 96 次，也不需要负责全部校验：从 [`assignments/RUN-SLOTS.md`](assignments/RUN-SLOTS.md) 任选 **1 个槽位**，开启全新会话跑 **1 次**，按模板提交真实日志与结果即可。详见 [`CALL-FOR-TESTERS.md`](CALL-FOR-TESTERS.md)；认领与讨论请到 [招募 Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1)。

- 快速开始：`node scripts/prepare-slot.mjs E01 A 1`
- 提交入口：新建 Issue 时选择“大众测评提交 / Community evaluation submission”模板，或把结果放到 `contributions/<github-name>/<run_id>/` 后提 PR。
- 个人提交记为 `COMMUNITY-SUBMISSION`；完整 96 次、版本可核验、盲评隔离且全日志公开的严格结果才可进入 Strict 报告流程。

## 文档与任务包

- 严格测试方案与空白结果模板：[TEST-DOC.md](TEST-DOC.md)
- 严格测试规范（同版配套）：[RULES.md](RULES.md)
- 任务分配与文件布局：[assignments/TASK-ASSIGNMENT.md](assignments/TASK-ASSIGNMENT.md)
- 16 项任务提示词与验收总览（供评审）：[REVIEW.md](REVIEW.md)
- 任务索引：[tasks/INDEX.md](tasks/INDEX.md)
- 96 次运行槽位分配：[assignments/run-plan.json](assignments/run-plan.json)（人读版：[assignments/RUN-SLOTS.md](assignments/RUN-SLOTS.md)）

> 当前任务包状态：`DRAFT_PENDING_REVIEW`，尚未锁定、尚未开始运行。