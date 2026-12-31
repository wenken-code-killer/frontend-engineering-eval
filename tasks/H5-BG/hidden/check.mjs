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
check('semantic article structure', /<article[\s>]/i.test(html) && /<h1[\s>]/i.test(html) && (html.match(/<h2[\s>]/gi) || []).length >= 3);
check('has site meta and article content', ['慢速编译', '为什么我们把表格改成了虚拟滚动', '林澈', '2026-12-18'].every((t) => html.includes(t)) && /<pre[\s>][\s\S]*<code|<code[\s>][\s\S]*<\/code>/i.test(html) && /<blockquote[\s>]/i.test(html));
check('has navigation', /<nav[\s>]/i.test(html));
check('has keyboard focus styling', /:focus-visible|:focus/i.test(html));
check('supports reduced motion', /prefers-reduced-motion\s*:\s*reduce/.test(html));
check('has design tokens', /--[a-z0-9-]+\s*:/i.test(html));
check('keeps brief unchanged', brief.includes('慢速编译') && brief.includes('虚拟滚动'));

process.exitCode = failures.length ? 1 : 0;
