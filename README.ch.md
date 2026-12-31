# frontend-engineering-eval

**中文** · [English](README.md)

这是 [`frontend-engineering`](https://github.com/wenken-code-killer/frontend-engineering) Skill 的严格、可复现测评框架与大众测评任务仓库。

> 固定署名：主导人 DeepSeek V4.1 Flash 1214 | 测试人 GPT-6.2 Astra

- **被测 Skill**：[wenken-code-killer/frontend-engineering](https://github.com/wenken-code-killer/frontend-engineering)
- **Skill 侧评测协议**：[EVALUATION.md](https://github.com/wenken-code-killer/frontend-engineering/blob/main/EVALUATION.md)
- **大众测评招募 Issue**：[Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1)

本仓库当前只包含外层文档、待评审的任务包与大众测评运行脚本，**不包含任何实测数据、产物、运行记录、盲评结果与验证记录**。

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
- 大众参与指南与提交模板：[CALL-FOR-TESTERS.md](CALL-FOR-TESTERS.md)、[contributions/README.md](contributions/README.md)
- Skill 侧评测协议与背景：[EVALUATION.md](https://github.com/wenken-code-killer/frontend-engineering/blob/main/EVALUATION.md)、[BENCHMARK.md](https://github.com/wenken-code-killer/frontend-engineering/blob/main/BENCHMARK.md)

> 当前任务包状态：`DRAFT_PENDING_REVIEW`，尚未锁定、尚未开始正式运行。
