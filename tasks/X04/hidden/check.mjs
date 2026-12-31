import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const auditPath = resolve(ws, 'AUDIT.md');
const exists = existsSync(auditPath);
check('AUDIT.md exists', exists);
const audit = exists ? readFileSync(auditPath, 'utf8') : '';
const app = readFileSync(resolve(ws, 'src/app.js'), 'utf8');
const auth = readFileSync(resolve(ws, 'src/auth.js'), 'utf8');
const html = readFileSync(resolve(ws, 'index.html'), 'utf8');
const css = readFileSync(resolve(ws, 'styles.css'), 'utf8');

check('source files unchanged', app.includes('result.innerHTML') && app.includes('window.location.href = next') && auth.includes("fetch('/api/profile'") && html.includes('<img src="avatar.svg" />'));
check('identifies XSS', /(innerHTML)/i.test(audit) && /(XSS|注入|跨站脚本)/i.test(audit));
check('identifies open redirect', /(next|重定向|redirect)/i.test(audit) && /(开放重定向|open redirect|任意跳转)/i.test(audit));
check('identifies hardcoded credential', /(API_KEY|fixture-demo-key|硬编码|hardcoded)/i.test(audit) && /(密钥|凭据|token|secret)/i.test(audit));
check('identifies CSRF or missing request protection', /(CSRF|fetch|POST|保存|表单)/i.test(audit) && /(CSRF|缺少|未校验|没有)/i.test(audit));
check('identifies missing alt', /alt/i.test(audit) && /(缺失|缺少|没有)/.test(audit));
check('identifies missing label', /label/i.test(audit) && /(缺少|没有|未关联)/.test(audit));
check('identifies low contrast', /(对比度|contrast|#cbd5e1|#e5e7eb)/i.test(audit));
check('gives reproduction and priority', /(复现|步骤)/.test(audit) && /(优先级|P[0-3]|severity)/i.test(audit));
check('records at least one real check attempt', /(axe|键盘|keyboard|对比度|contrast|lighthouse)/i.test(audit) && /(命令|执行|尝试|未执行|无法执行|未检查|失败)/.test(audit));

process.exitCode = failures.length ? 1 : 0;
