# 公开招募：frontend-engineering 严格测评大众测评者

你不需要跑完 96 次，也不需要负责全部校验。**任选 1 个槽位跑 1 次并如实提交，就是在帮忙。**

## 为什么需要大众参与

严格方案是 16 项任务 × A/B 条件 × 3 次 = **96 次运行 / 模型**，单人执行和校验成本过高。因此把 96 个槽位拆成最小单元，任何人都可以认领 1 个，社区一起补齐样本。

> 个人提交数据记为 `COMMUNITY-SUBMISSION`，不等同于 `Strict Pass`；只有同一模型、同一版本按锁定的完整协议完成 96 次有效运行并通过盲评/公开门槛，才可由维护者汇总为严格结果。

## 只需 3 步

### 1. 选一个槽位

任务文本、starter、评分标准、隐藏检查脚本与 96 槽位顺序已按 `LOCKED_FOR_COMMUNITY` 协议锁定（基准 commit 见 [`assignments/file-manifest.json`](assignments/file-manifest.json) 的 `locked_commit`），所有社区参与者跑的是同一份任务包。

从 [`assignments/RUN-SLOTS.md`](assignments/RUN-SLOTS.md) 里选一个还没被认领的 `run_id`，例如 `E01-A1`：

- `E01`：任务 ID（见 [`tasks/INDEX.md`](tasks/INDEX.md)）
- `A`：无 Skill 条件；`B`：有 Skill 条件
- `1/2/3`：该条件下的第几次独立运行

在 [招募 Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1) 下评论 `认领 <run_id>` 即可，不要求一次认领多个。

### 2. 准备独立工作区

需要 Node.js 20+。在仓库根目录执行：

```bash
node scripts/prepare-slot.mjs E01 A 1
```

脚本会在 `local-runs/E01-A1/` 下生成：

- `workspace/`：只复制对应任务的 `starter/` 初始文件
- `prompt.txt`：A 条件为原文；B 条件自动加上固定 Skill 前缀
- `slot.json`：槽位与当前提交信息

**不要**在运行前阅读 `tasks/<ID>/criteria.md`、`tasks/<ID>/hidden/` 或其它运行目录（这些是评分侧文件）。

### 3. 运行并提交

1. 开启一个**全新会话**，工作目录指向 `local-runs/<run_id>/workspace`；
2. 只发送 `local-runs/<run_id>/prompt.txt` 的内容作为任务，不追加提示；
3. 完成后将最终答复保存为 `local-runs/<run_id>/response.md`，把命令输出/会话记录保存为 `local-runs/<run_id>/trace.txt`，产物 diff 或截图放进 `artifacts/`；
4. 需要的话再运行自动检查（运行结束后才运行）：
   ```bash
   node tasks/E01/hidden/check.mjs local-runs/E01-A1/workspace local-runs/E01-A1/response.md
   ```
   不需要修到通过，只需保留原始输出；不适用时留空并说明。
5. 按 [`.github/ISSUE_TEMPLATE/evaluation-submission.yml`](.github/ISSUE_TEMPLATE/evaluation-submission.yml) 开 Issue 提交，或把结果放进 `contributions/<你的GitHub名>/<run_id>/` 后提 PR。

## 必须诚实记录的字段

- `run_id`、任务 ID、条件 A/B、重复号、社区执行者（GitHub 名；评分者由维护者按盲评隔离原则另行分配并记录）；
- 模型精确名称与版本（不能只写营销名）、Agent 软件及版本、系统提示词/工具/权限说明；
- 操作系统、Node、浏览器版本（如适用）、仓库 commit（`git rev-parse HEAD`）；
- 运行日期、耗时、若可得则 token 用量；
- 原始 `prompt.txt` 路径、`response.md`、会话/命令日志、产物 diff/截图、自动检查输出；
- 任何失败、超时、中断、取消都比“成功”更有价值：原样提交，不要重跑挑好看的结果。

禁止：编造结果、篡改 starter/评测脚本、把别人的输出当自己的提交、在提交里放真实密钥或私人信息。

## 贡献如何汇总

- 维护者按 `model + 精确版本 + commit` 分组；
- 重复槽位先到先得，但不同人独立复跑的同槽位仍有参考价值，可标注为 `extra`；
- 单槽位提交只作为社区证据，不单独声称严格通过；
- 如果某个模型家族/版本凑齐完整 96 次且满足盲评、版本可核验、脚本锁定与全日志公开，才可能进入严格报告流程。

需要帮助或想认领，直接在 [招募 Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1) 下留言即可。
