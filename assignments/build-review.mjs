import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const repo = resolve(import.meta.dirname, '..');
const tasks = ['E01','E02','E03','E04','E05','E06','E07','E08','E09','E10','H5-DB','H5-BG','X01','X02','X03','X04'];
const lines = [
  '# 严格测评任务总览（供评审）',
  '',
  '> 状态：`LOCKED_FOR_COMMUNITY`（协议已锁定，尚未运行，无任何实测数据）',
  '> 严格基线方案署名（非社区提交执行者）：主导人：DeepSeek V4.1 Flash 1214 | 测试人：GPT-6.2 Astra',
  '> 分配表：`assignments/TASK-ASSIGNMENT.md`；运行槽位：`assignments/run-plan.json`；锁定基准见 `assignments/file-manifest.json` 的 `locked_commit`',
  '',
  '## 0. 任务与文件分配一览',
  '',
  '| 批次 | ID | 任务 | 类型 | 模式 | Starter 文件 | 交付物 |',
  '|---|---|---|---|---|---|---|',
];
const blocks = [];
for (const [index, id] of tasks.entries()) {
  const meta = JSON.parse(readFileSync(join(repo, 'tasks', id, 'meta.json'), 'utf8'));
  const prompt = readFileSync(join(repo, 'tasks', id, 'prompt.md'), 'utf8').trim();
  const criteria = readFileSync(join(repo, 'tasks', id, 'criteria.md'), 'utf8').trim();
  const batch = Math.floor(index / 4) + 1;
  const starter = meta.starter_files.join('、') || '（无）';
  lines.push(`| ${batch} | ${id} | ${meta.title} | ${meta.category} | ${meta.mode} | ${starter} | ${meta.deliverable} |`);
  blocks.push([
    `## 任务 ${String(index + 1).padStart(2, '0')} · ${id} · ${meta.title}`,
    '',
    `- 批次：${batch}｜类型：${meta.category}｜模式：${meta.mode}`,
    `- 交付物：${meta.deliverable}`,
    `- Starter：\`tasks/${id}/starter/\`（文件清单：${starter}）`,
    `- 验收标准：\`tasks/${id}/criteria.md\`；自动检查：\`tasks/${id}/hidden/check.mjs\``,
    '',
    '### 执行 Prompt（A 条件原文）',
    '',
    '```text',
    prompt,
    '```',
    '',
    '### 验收摘要（评分者用，不发给执行者）',
    '',
    criteria,
    '',
  ].join('\n'));
}
lines.push(...blocks);
lines.push('## 附录 A. 固定 B 条件前缀', '', '```text', '请使用 frontend-engineering Skill 完成本任务：开始前先读取 SKILL.md 以及它要求的引用文件，并按其流程执行。', '```', '');
lines.push('## 附录 B. 目录布局', '', '```text', 'tasks/<ID>/prompt.md      执行任务文本（A/B 共用正文）', 'tasks/<ID>/meta.json      元数据', 'tasks/<ID>/criteria.md    隐藏验收标准', 'tasks/<ID>/starter/       固定初始工作区', 'tasks/<ID>/hidden/check.mjs 自动检查脚本', 'assignments/TASK-ASSIGNMENT.md 分配说明', 'assignments/run-plan.json 96 个运行槽位', 'runs/<TASK>/<A|B>/r<1..3>/ 正式运行目录（运行时生成）', '```', '');
lines.push('## 附录 C. 运行与锁定提醒', '', '- 16 项 × A/B 2 条件 × 3 次 = 96 次 / 模型。', '- 任务文本、starter、评分标准与 hidden 检查已按 `assignments/file-manifest.json` 的 `locked_commit` 锁定；正式首次严格运行后不得再改 prompt、rubric、starter 或 hidden 检查，违规整轮 `VOID`。', '- 社区单槽位提交记为 `COMMUNITY-SUBMISSION`，执行者与评分者按实际记录，不预设为严格基线署名。', '- 运行前不向外暴露 `tasks/<ID>/hidden/`、`criteria.md` 与 `assignments/run-plan.json` 中的评分/映射信息给执行 Agent。', '');
writeFileSync(join(repo, 'REVIEW.md'), lines.join('\n'));
console.log(`wrote REVIEW.md (${tasks.length} tasks)`);
