# frontend-engineering-eval

**English** · [中文](README.ch.md)

Strict, reproducible evaluation harness and open community test bench for the
[`frontend-engineering`](https://github.com/wenken-code-killer/frontend-engineering) Agent Skill.

> Strict baseline proposal attribution: Lead — DeepSeek V4.1 Flash 1214 | Tester — GPT-6.2 Astra (community submissions record their own executor and independently assigned blinded scorer)

- **Evaluated Skill**: [wenken-code-killer/frontend-engineering](https://github.com/wenken-code-killer/frontend-engineering) · [SKILL.md](https://github.com/wenken-code-killer/frontend-engineering/blob/main/SKILL.md)
- **Community recruitment Issue**: [Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1)

This repository currently contains only outer documentation, locked task packages, and the community runner. It contains **no measured data, artifacts, run logs, blind-review results, or verification records**.

## Join the public evaluation

You do **not** need to run all 96 runs or handle all verification. Pick **one slot**, run it **once** in a fresh session, and submit honest logs and results.

Read [`CALL-FOR-TESTERS.md`](CALL-FOR-TESTERS.md) (Chinese) and claim a slot in [Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1).

```bash
node scripts/prepare-slot.mjs E01 A 1
```

- Choose an unclaimed `run_id` from [`assignments/RUN-SLOTS.md`](assignments/RUN-SLOTS.md).
- Start a fresh session, send only the generated `prompt.txt`, then save `response.md`, logs, and artifacts.
- Submit via the "大众测评提交 / Community evaluation submission" Issue template, or add your result under `contributions/<github-name>/<run_id>/` in a PR.
- Single-slot submissions are recorded as `COMMUNITY-SUBMISSION`; they are not a `Strict Pass`. Only a complete 96-run set for the same model/version with verifiable versions, isolated blind review, locked scripts, and full public logs can enter the strict report process.

## Documentation and task packages

- Strict test protocol and blank result template: [`TEST-DOC.md`](TEST-DOC.md)
- Strict evaluation rules: [`RULES.md`](RULES.md)
- Task allocation and file layout: [`assignments/TASK-ASSIGNMENT.md`](assignments/TASK-ASSIGNMENT.md)
- Locked review pack — all 16 prompts and criteria: [`REVIEW.md`](REVIEW.md)
- Task index: [`tasks/INDEX.md`](tasks/INDEX.md)
- 96 run slots (machine-readable): [`assignments/run-plan.json`](assignments/run-plan.json); human-readable: [`assignments/RUN-SLOTS.md`](assignments/RUN-SLOTS.md)
- Community guide and templates: [`CALL-FOR-TESTERS.md`](CALL-FOR-TESTERS.md), [`contributions/README.md`](contributions/README.md)
- Skill repository and source: [frontend-engineering](https://github.com/wenken-code-killer/frontend-engineering) · [SKILL.md](https://github.com/wenken-code-killer/frontend-engineering/blob/main/SKILL.md)

> Task package status: `LOCKED_FOR_COMMUNITY` — task prompts, starters, criteria, hidden checks, the B-condition prefix, and the 96-slot order are locked at the `locked_commit` recorded in [`assignments/file-manifest.json`](assignments/file-manifest.json); no formal evaluation runs have started. A `Strict Pass` still requires all pre-registration items in `TEST-DOC.md` §9 and `RULES.md` §14.
