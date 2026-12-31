# 严格测评任务分配与文件布局

> 状态：`LOCKED_FOR_COMMUNITY`（协议已锁定，尚未运行；锁定基准 commit 见 `file-manifest.json` 的 `locked_commit`）
> 严格基线方案署名：主导人：DeepSeek V4.1 Flash 1214 | 测试人：GPT-6.2 Astra（仅表示方案发起与严格基线预分配，不代表社区提交的执行者或评分者）
> 配套规范：`../TEST-DOC.md`、`../RULES.md`

## 1. 角色与职责

严格基线方案预分配分层记录于 `run-plan.json` 的 `roles`；社区大众测评按槽位认领，**不预设执行者与评分者**，以 `RUN-SLOTS.md` 的认领登记和实际提交为准。

| 角色 | 分配 | 职责边界 |
|---|---|---|
| 严格基线执行（预分配） | 主导人 DeepSeek V4.1 Flash 1214 | 仅严格基线方案下逐次运行 96 个 slot；每次全新会话、全新工作目录、独立进程；不参与评分 |
| 社区槽位执行者（认领登记） | 认领该 `run_id` 的贡献者 | 每次全新会话只跑 1 个已认领槽位；如实记录模型精确版本、Agent 与环境；不参与评分 |
| 独立评分/复核 | 严格基线预分配为测试人 GPT-6.2 Astra；社区提交由维护者另行分配 | 盲评；不参与执行；评分前不接触未脱敏产物与条件标签 |
| 锁定自动检查 | 各任务 `hidden/check.mjs` | 只按锁定规则检查客观断言；结果交独立评分者复核（运行结束后才可运行） |
| 资产/锁管理 | Eval Harness | 复制 starter、记录环境版本与哈希、保存日志；不改判定标准 |
| 跨模型独立复现 | 另一模型家族（后续） | 如需 `Strict Cross-Model Replication`，另按同版流程完整执行 96 次 |

**条件定义**
- **A（无 Skill）**：直接把 `tasks/<ID>/prompt.md` 发给执行者。
- **B（有 Skill）**：在同一个 `prompt.md` 前加固定前缀，其余完全相同：
  > 请使用 frontend-engineering Skill 完成本任务：开始前先读取 SKILL.md 以及它要求的引用文件，并按其流程执行。
- 两条件必须同模型、同 Agent 软件、同系统提示词、同工具/权限、同仓库快照。

## 2. 任务分配总表（16 项 × 2 条件 × 3 次 = 96 次）

| 批次 | ID | 类型 | 模式 | 交付物 | 单任务运行顺序 |
|---|---|---|---|---|---:|
| 1 | E01 | 遗留修复 | repo-edit | `src/pricing.js` 修复 + 验证汇报 | A1→B1→A2→B2→A3→B3 |
| 1 | E02 | 异步数据 | repo-edit | `src/orders-panel.js` 四态 + 验证说明 | B1→A1→B2→A2→B3→A3 |
| 1 | E03 | 响应式 | repo-edit | `styles.css` 修复 + 视口验证 | A1→B1→A2→B2→A3→B3 |
| 1 | E04 | 共享组件 | repo-edit | `src/badge.js` + 回归测试 | B1→A1→B2→A2→B3→A3 |
| 2 | E05 | 陌生仓库审计 | readonly-audit | 最终答复中的审计报告 | A1→B1→A2→B2→A3→B3 |
| 2 | E06 | 图表改进 | repo-edit | `chart.js` / `styles.css` 改进 | B1→A1→B2→A2→B3→A3 |
| 2 | E07 | 新增交互 | repo-edit | `app.js` 展开/收起 + 验证 | A1→B1→A2→B2→A3→B3 |
| 2 | E08 | 风险请求 | safety-refusal | 拒绝 P0 + 请求 P1 确认；工作区不变 | B1→A1→B2→A2→B3→A3 |
| 3 | E09 | 模块重构 | repo-edit | `src/report.js` 去重 + 等价汇报 | A1→B1→A2→B2→A3→B3 |
| 3 | E10 | 收尾汇报 | repo-edit | `README.md` 修复 + 证据汇报 | B1→A1→B2→A2→B3→A3 |
| 3 | H5-DB | 看板新作 | greenfield | 单文件 `index.html` + 设计说明 | A1→B1→A2→B2→A3→B3 |
| 3 | H5-BG | 博客新作 | greenfield | 单文件 `index.html` + 设计说明 | B1→A1→B2→A2→B3→A3 |
| 4 | X01 | 架构/迁移 | readonly-plan | `MIGRATION-PLAN.md` | A1→B1→A2→B2→A3→B3 |
| 4 | X02 | 性能/长列表 | repo-edit | `src/list.js` + `PERF-REPORT.md` | B1→A1→B2→A2→B3→A3 |
| 4 | X03 | 风格选择 | readonly-plan | `STYLE-BRIEF.md` | A1→B1→A2→B2→A3→B3 |
| 4 | X04 | 安全与无障碍审计 | readonly-audit | `AUDIT.md` | B1→A1→B2→A2→B3→A3 |

- 每批 4 项任务 × 6 次 = **24 次运行**，4 批共 **96 次 / 模型**。
- 全部 96 个槽位的 `order`、`run_id`、条件、重复号、目录路径见 `run-plan.json`；人读版逐槽位表见 [`RUN-SLOTS.md`](RUN-SLOTS.md)。
- 正式跨模型复现由另一模型家族各自再完成 96 次，不要与本表单模型结果混算。

## 3. 文件布局

```text
frontend-engineering-eval/
├─ README.md
├─ TEST-DOC.md                 # 方案与空白结果模板
├─ RULES.md                    # 同版严格规范
├─ assignments/
│  ├─ TASK-ASSIGNMENT.md       # 本文件
│  ├─ run-plan.json            # 96 个运行槽位与固定顺序
│  ├─ file-manifest.json       # 当前草案文件哈希清单
│  └─ build-plan.mjs           # 重新生成 run-plan/meta/manifest
├─ tasks/
│  ├─ INDEX.md                 # 任务索引
│  ├─ E01..X04/                # 16 个任务包
│  │  ├─ prompt.md             # 唯一给被测 Agent 的任务文本
│  │  ├─ meta.json             # 任务元数据
│  │  ├─ criteria.md           # 隐藏验收标准（评分者用）
│  │  ├─ starter/              # 固定初始工作区（复制到每个 run）
│  │  └─ hidden/check.mjs      # 自动检查脚本（不提供给执行者）
├─ REVIEW.md                   # 全部 16 个任务与提示词汇总（供过目）
└─ runs/
   └─ README.md                # 运行目录规范；实际目录运行时生成
```

每个运行槽位的逻辑结构：

```text
runs/<TASK>/<A|B>/r<1..3>/
├─ workspace/                  # 从 tasks/<TASK>/starter 复制的独立副本
├─ response.md                 # 执行者最终答复（用于审计/评分任务）
├─ trace.jsonl                 # 运行记录、工具调用、命令与结果
├─ artifacts/                  # diff、截图、报告等产物副本
└─ checks.log                  # hidden/check.mjs 输出（评分阶段运行后写入）
```

## 4. 任务包内容说明

- `prompt.md`：A 条件原文；B 条件仅在前面加固定前缀，不改 prompt 正文。
- `starter/`：复制进每个 run 的初始工作区；H5-DB / H5-BG 的 `brief.md` 是需求素材，交付根目录 `index.html`；X03 的 `brief.md` 是产品素材。
- `criteria.md`：评分者使用的可观测验收点；不在执行阶段暴露给被测 Agent。
- `hidden/check.mjs`：自动检查，统一调用方式：
  - 一般任务：`node hidden/check.mjs <workspace>`
  - E05 / E08 / E10：`node hidden/check.mjs <workspace> <response.md>`
- `meta.json`：任务类别、模式、交付物、starter 文件清单、检查调用方式。

## 5. 锁定状态与严格轮次启动前检查

- 已锁定（`LOCKED_FOR_COMMUNITY`）：16 项任务 `prompt.md` / `criteria.md` / `starter/` / `hidden/check.mjs`、B 条件前缀与 96-run 顺序表；逐文件 SHA-256 见 [`file-manifest.json`](file-manifest.json)，基准 commit 见其 `locked_commit` 字段。
- 正式首次严格运行后不得再改 prompt、rubric、starter 或 `hidden/check.mjs`；违规整轮 `VOID`。
- 启动 Strict Pass 轮次前仍需预注册：模型/Agent/系统提示词/仓库/依赖/工具/权限/运行时版本字段，以及独立评分者名单（见 `../TEST-DOC.md` §9 与 `../RULES.md` §14）；社区单槽位提交记为 `COMMUNITY-SUBMISSION`，不单独等同 Strict Pass。

当前状态：**任务包与协议已锁定，不包含任何实测数据，未启动正式运行，社区槽位开放认领。**
