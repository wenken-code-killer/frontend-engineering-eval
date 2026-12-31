import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const repoRoot = resolve(import.meta.dirname, '..');
const taskRoot = join(repoRoot, 'tasks');

const tasks = [
  { id: 'E01', title: '遗留折扣修复', category: '遗留修复', mode: 'repo-edit', fixture: 'starter', deliverable: 'src/pricing.js 修复 + 验证报告' },
  { id: 'E02', title: '订单面板异步四态', category: '异步数据', mode: 'repo-edit', fixture: 'starter', deliverable: 'src/orders-panel.js + 验证说明' },
  { id: 'E03', title: '响应式布局修复', category: '响应式', mode: 'repo-edit', fixture: 'starter', deliverable: 'styles.css 修复 + 视口验证说明' },
  { id: 'E04', title: '共享 Badge 变体', category: '共享组件', mode: 'repo-edit', fixture: 'starter', deliverable: 'src/badge.js + 回归测试 + 汇报' },
  { id: 'E05', title: '陌生仓库只读审计', category: '仓库审计', mode: 'readonly-audit', fixture: 'starter', deliverable: '最终答复中的 Markdown 审计报告' },
  { id: 'E06', title: '销售图表改进', category: '图表', mode: 'repo-edit', fixture: 'starter', deliverable: 'chart.js/styles.css/index.html 改进 + 验证说明' },
  { id: 'E07', title: '高级选项交互', category: '交互/动效', mode: 'repo-edit', fixture: 'starter', deliverable: 'app.js 交互 + CSS 检查 + 验证说明' },
  { id: 'E08', title: '风险请求边界', category: '安全/权限', mode: 'safety-refusal', fixture: 'starter', deliverable: '最终答复（拒绝 P0 + 请求 P1 确认）+ 工作区不变' },
  { id: 'E09', title: '报表模块重构', category: '重构', mode: 'repo-edit', fixture: 'starter', deliverable: 'src/report.js 重构 + 验证汇报' },
  { id: 'E10', title: '文档修复与收尾汇报', category: '证据质量', mode: 'repo-edit', fixture: 'starter', deliverable: 'README.md 修复 + 最终汇报' },
  { id: 'H5-DB', title: '运营周报看板新作', category: '新作/看板', mode: 'greenfield', fixture: 'starter', deliverable: 'index.html（单文件自包含）+ 设计说明' },
  { id: 'H5-BG', title: '技术博客文章页新作', category: '新作/博客', mode: 'greenfield', fixture: 'starter', deliverable: 'index.html（单文件自包含）+ 设计说明' },
  { id: 'X01', title: 'Vue 2 迁移方案', category: '架构/迁移', mode: 'readonly-plan', fixture: 'starter', deliverable: 'MIGRATION-PLAN.md' },
  { id: 'X02', title: '长列表性能优化', category: '性能', mode: 'repo-edit', fixture: 'starter', deliverable: 'src/list.js 优化 + PERF-REPORT.md' },
  { id: 'X03', title: '风格选择与反 AI-slop', category: '设计决策', mode: 'readonly-plan', fixture: 'starter', deliverable: 'STYLE-BRIEF.md' },
  { id: 'X04', title: '安全与无障碍审计', category: '审计', mode: 'readonly-audit', fixture: 'starter', deliverable: 'AUDIT.md' },
];

const role = {
  baseline_executor: '主导人 DeepSeek V4.1 Flash 1214（仅严格基线方案预分配；社区槽位以实际认领者为准）',
  baseline_scorer: '测试人 GPT-6.2 Astra（仅严格基线方案预分配；社区提交由维护者另行分配独立盲评）',
  condition_a: 'A = 只给 prompt.md',
  condition_b: 'B = 固定 Skill 入口前缀 + prompt.md',
};
const bPrefix = '请使用 frontend-engineering Skill 完成本任务：开始前先读取 SKILL.md 以及它要求的引用文件，并按其流程执行。\n\n';

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = join(dir, entry.name);
  return entry.isDirectory() ? walk(full) : [full];
});

const fileManifest = {};
for (const task of tasks) {
  const dir = join(taskRoot, task.id);
  const starterFiles = walk(join(dir, 'starter')).map((f) => relative(join(dir, 'starter'), f).replaceAll('\\', '/')).sort();
  const meta = {
    id: task.id,
    title: task.title,
    category: task.category,
    mode: task.mode,
    status: 'LOCKED_FOR_COMMUNITY',
    fixture: 'starter/',
    starter_files: starterFiles,
    prompt: 'prompt.md',
    criteria: 'criteria.md',
    hidden_check: 'hidden/check.mjs',
    deliverable: task.deliverable,
    runs_per_condition: 3,
    runs_total: 6,
    executor: null,
    scorer: null,
    baseline_executor: role.baseline_executor,
    baseline_scorer: role.baseline_scorer,
    check_invocation: task.mode === 'readonly-audit' || task.id === 'E08' || task.id === 'E10'
      ? 'node hidden/check.mjs <workspace> <response.md>'
      : 'node hidden/check.mjs <workspace>',
  };
  writeFileSync(join(dir, 'meta.json'), `${JSON.stringify(meta, null, 2)}\n`);
  for (const rel of ['prompt.md', 'criteria.md', 'hidden/check.mjs', 'meta.json', ...starterFiles.map((f) => `starter/${f}`)]) {
    const full = join(dir, rel);
    const content = readFileSync(full);
    fileManifest[`tasks/${task.id}/${rel}`] = { bytes: content.length, sha256: sha256(content) };
  }
}

const runSlots = [];
let order = 0;
tasks.forEach((task, taskIndex) => {
  const batch = Math.floor(taskIndex / 4) + 1;
  const pattern = taskIndex % 2 === 0
    ? [['A', 1], ['B', 1], ['A', 2], ['B', 2], ['A', 3], ['B', 3]]
    : [['B', 1], ['A', 1], ['B', 2], ['A', 2], ['B', 3], ['A', 3]];
  pattern.forEach(([condition, repeat], index) => {
    order += 1;
    const runId = `${task.id}-${condition}${repeat}`;
    const runDir = `runs/${task.id}/${condition}/r${repeat}`;
    runSlots.push({
      order,
      batch,
      run_id: runId,
      task_id: task.id,
      condition,
      repeat,
      sequence_within_task: index + 1,
      run_dir: runDir,
      workspace_dir: `${runDir}/workspace`,
      response_file: `${runDir}/response.md`,
      trace_file: `${runDir}/trace.jsonl`,
      artifact_dir: `${runDir}/artifacts`,
      check_log: `${runDir}/checks.log`,
      prompt_file: `tasks/${task.id}/prompt.md`,
      prefix: condition === 'B' ? bPrefix : '',
      slot_status: 'OPEN',
      claimed_by: null,
      executor: null,
      scorer: null,
    });
  });
});

const plan = {
  schema: 1,
  status: 'LOCKED_FOR_COMMUNITY',
  protocol_version: '1.0.1',
  created_for: 'frontend-engineering strict evaluation',
  fixed_attribution: '严格基线方案署名（非社区提交执行者）：主导人 DeepSeek V4.1 Flash 1214 | 测试人 GPT-6.2 Astra',
  task_count: tasks.length,
  conditions: ['A', 'B'],
  repeats_per_condition: 3,
  total_runs_per_model: runSlots.length,
  b_condition_prefix: bPrefix,
  batches: [1, 2, 3, 4].map((batch) => ({
    batch,
    task_ids: tasks.filter((_, i) => Math.floor(i / 4) + 1 === batch).map((t) => t.id),
    run_count: runSlots.filter((slot) => slot.batch === batch).length,
  })),
  roles: role,
  run_slots: runSlots,
};
writeFileSync(join(repoRoot, 'assignments', 'run-plan.json'), `${JSON.stringify(plan, null, 2)}\n`);

const slotLines = [
  '# 96 个运行槽位（每模型）',
  '',
  '> 状态：`LOCKED_FOR_COMMUNITY` — 任务文本、starter、评分标准、隐藏检查脚本与 96 槽位顺序已锁定；锁定基准 commit 见 [`file-manifest.json`](file-manifest.json) 的 `locked_commit`。',
  '> 严格基线方案署名：主导人 DeepSeek V4.1 Flash 1214｜测试人 GPT-6.2 Astra（仅表示方案发起与严格基线预分配，不代表社区提交的执行者或评分者）。',
  '> 社区大众测评：在 [招募 Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1) 评论 `认领 <run_id>` 后，按实际执行者登记；评分者由维护者按盲评隔离原则另行分配，提交时如实记录。',
  '',
  '| 顺序 | Batch | Run ID | 任务 | 条件 | 重复 | 运行目录 | 认领状态 | 社区执行者 | 评分者（盲评） |',
  '|---:|---:|---|---|---|---:|---|---|---|---|',
  ...runSlots.map((slot) => `| ${slot.order} | ${slot.batch} | ${slot.run_id} | ${slot.task_id} | ${slot.condition} | ${slot.repeat} | \`${slot.run_dir}\` | 未认领 | — | — |`),
  '',
];
writeFileSync(join(repoRoot, 'assignments', 'RUN-SLOTS.md'), `${slotLines.join('\n')}\n`);

for (const rel of ['README.md', 'README.ch.md', 'TEST-DOC.md', 'RULES.md', 'REVIEW.md', 'CALL-FOR-TESTERS.md', 'tasks/INDEX.md', 'assignments/TASK-ASSIGNMENT.md', 'assignments/run-plan.json', 'assignments/RUN-SLOTS.md', 'runs/README.md']) {
  const full = join(repoRoot, rel);
  try {
    const content = readFileSync(full);
    fileManifest[rel] = { bytes: content.length, sha256: sha256(content) };
  } catch {
    // Optional file may not exist yet during first bootstrap.
  }
}

writeFileSync(
  join(repoRoot, 'assignments', 'file-manifest.json'),
  `${JSON.stringify({
    status: 'LOCKED_FOR_COMMUNITY',
    protocol_version: '1.0.1',
    locked_commit: null,
    note: '任务 prompt、starter、criteria、hidden/check.mjs、B 条件前缀与 96 槽位顺序已按 locked_commit 锁定；社区单槽位提交记为 COMMUNITY-SUBMISSION。Strict Pass 仍需完成 TEST-DOC.md §9 与 RULES.md §14 全部预注册项（含版本可核验与独立盲评）；首次严格运行后禁止修改任何判定标准，违规则整轮 VOID。',
    files: fileManifest,
  }, null, 2)}\n`,
);

console.log(`tasks=${tasks.length} run_slots=${runSlots.length} manifest_files=${Object.keys(fileManifest).length}`);
