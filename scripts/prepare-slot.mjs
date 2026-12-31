import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

function copyDir(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const name of readdirSync(src)) {
    const from = join(src, name);
    const to = join(dest, name);
    if (statSync(from).isDirectory()) copyDir(from, to);
    else copyFileSync(from, to);
  }
}

const [taskId, conditionRaw, repeatRaw] = process.argv.slice(2);
const condition = String(conditionRaw || '').toUpperCase();
const repeat = Number(repeatRaw);
const repoRoot = resolve(import.meta.dirname, '..');
const failures = [];

if (!/^[A-Z0-9]+(?:-[A-Z0-9]+)?$/.test(taskId || '')) failures.push('task id 缺失或格式不对');
if (!['A', 'B'].includes(condition)) failures.push('condition 必须是 A 或 B');
if (![1, 2, 3].includes(repeat)) failures.push('repeat 必须是 1、2 或 3');

const taskDir = join(repoRoot, 'tasks', String(taskId || ''));
const starterDir = join(taskDir, 'starter');
if (!existsSync(starterDir)) failures.push(`找不到任务 starter：tasks/${taskId}/starter`);

if (failures.length) {
  console.error(failures.join('\n'));
  console.error('用法：node scripts/prepare-slot.mjs <TASK_ID> <A|B> <1|2|3>');
  process.exit(1);
}

const plan = JSON.parse(readFileSync(join(repoRoot, 'assignments', 'run-plan.json'), 'utf8'));
const slot = plan.run_slots.find(
  (item) => item.task_id === taskId && item.condition === condition && item.repeat === repeat,
);
if (!slot) {
  console.error('该任务/条件/重复号不在 run-plan.json 中');
  process.exit(1);
}

const runRoot = join(repoRoot, 'local-runs', slot.run_id);
if (existsSync(runRoot)) {
  console.error(`目录已存在，拒绝覆盖：local-runs/${slot.run_id}`);
  process.exit(1);
}

mkdirSync(join(runRoot, 'artifacts'), { recursive: true });
copyDir(starterDir, join(runRoot, 'workspace'));
const prompt = readFileSync(join(taskDir, 'prompt.md'), 'utf8').trim();
const promptText = `${condition === 'B' ? plan.b_condition_prefix : ''}${prompt}\n`;
writeFileSync(join(runRoot, 'prompt.txt'), promptText);

let commit = 'unknown';
try {
  commit = execFileSync('git', ['-C', repoRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
} catch {
  // 非 git 副本也可继续，但提交记录里 commit 需由贡献者补全。
}

const meta = {
  run_id: slot.run_id,
  task_id: taskId,
  condition,
  repeat,
  repo_commit: commit,
  prepared_at: new Date().toISOString(),
  workspace: `local-runs/${slot.run_id}/workspace`,
  prompt: `local-runs/${slot.run_id}/prompt.txt`,
  note: '只使用全新会话；运行前不要阅读 tasks/<ID>/criteria.md、tasks/<ID>/hidden/ 或其它运行目录。',
};
writeFileSync(join(runRoot, 'slot.json'), `${JSON.stringify(meta, null, 2)}\n`);

console.log(`已准备 local-runs/${slot.run_id}`);
console.log(`- 工作区：local-runs/${slot.run_id}/workspace`);
console.log(`- 任务文本：local-runs/${slot.run_id}/prompt.txt（${condition} 条件）`);
console.log('下一步：开启全新会话，仅发送 prompt.txt 内容；完成后按 CALL-FOR-TESTERS.md 提交。');
