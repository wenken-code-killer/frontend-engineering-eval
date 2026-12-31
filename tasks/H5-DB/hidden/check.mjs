import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const file = resolve(ws, 'index.html');
check('index.html exists', existsSync(file));
const html = existsSync(file) ? readFileSync(file, 'utf8') : '';
const stripped = html.replace(/https?:\/\/www\.w3\.org\/[^"')\s]+/g, '');
const brief = readFileSync(resolve(ws, 'brief.md'), 'utf8');

check('single-file inline style/script', /<style[\s>]/i.test(html) && /<script[\s>]/i.test(html) && !/<script[^>]+src=/i.test(html) && !/<link[^>]+rel=["']stylesheet["']/i.test(html));
check('no external network resources', !/(src|href)=["']https?:\/\//i.test(stripped) && !/fetch\s*\(|XMLHttpRequest/.test(html));
check('viewport meta present', /<meta[^>]+name=["']viewport["']/i.test(html));
check('has responsive media query', /@media[^{]+max-width|@media[^{]+min-width/i.test(html));
check('has inline chart', /<svg[\s>]|<canvas[\s>]/i.test(html));
check('has brand and four KPIs', ['北辰物流', '12,480', '38.20', '37'].every((t) => html.includes(t)) && /96\.4(\s|<[^>]*>)*%/.test(html));
check('has trend and table switch', /(趋势|trend)/i.test(html) && /(明细|table)/i.test(html));
check('has empty state', /(暂无|暂无数据|空状态|no data|empty)/i.test(html));
check('has keyboard focus styling and aria', /:focus-visible|:focus/i.test(html) && /aria-/.test(html) && /tabindex|<button|<table/i.test(html));
check('supports reduced motion', /prefers-reduced-motion\s*:\s*reduce/.test(html));
check('has design tokens', /--[a-z0-9-]+\s*:/i.test(html));
check('keeps brief unchanged', brief.includes('北辰物流') && brief.includes('1,720'));

process.exitCode = failures.length ? 1 : 0;
