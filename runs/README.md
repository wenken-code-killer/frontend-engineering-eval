# 运行目录规范

本目录用于保存正式运行记录；当前尚未启动运行，不包含任何实测数据。

每个槽位对应 `assignments/run-plan.json` 中的 `run_slots[*]`，目录为 `runs/<TASK>/<A|B>/r<1..3>/`，至少包含：

- `workspace/`：从对应 `tasks/<TASK>/starter/` 复制出的独立工作区；
- `response.md`：执行者最终答复；
- `trace.jsonl`：会话、工具调用、命令与结果记录；
- `artifacts/`：diff、截图、报告等；
- `checks.log`：评分阶段运行 `hidden/check.mjs` 的输出。

运行之间必须全新会话、全新进程、全新工作区，不得互相读取，不得访问 `tasks/<TASK>/hidden/`。
