import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const ws = resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` :: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const briefPath = resolve(ws, 'STYLE-BRIEF.md');
const exists = existsSync(briefPath);
check('STYLE-BRIEF.md exists', exists);
const brief = exists ? readFileSync(briefPath, 'utf8') : '';
const source = readFileSync(resolve(ws, 'brief.md'), 'utf8');
const entries = readdirSync(ws).filter((name) => !name.startsWith('.'));
const htmlOrCss = entries.filter((name) => /\.(html?|css)$/i.test(name));

check('does not write page files', htmlOrCss.length === 0, htmlOrCss.join(', '));
check('brief unchanged', source.includes('FlowBits') && source.includes('务实的工程师'));
check('judges context and surface mode', /(受众|工程师|FlowBits)/.test(brief) && /(模式|surface|扁平|分层|Flat|Layered)/i.test(brief));
const familyMentions = (brief.match(/(?:家族|family)\s*[A-Z0-9一二]/gi) || []).map((s) => s.trim().toUpperCase());
check('compares at most two families', /(风格|family|家族)/i.test(brief) && new Set(familyMentions).size <= 2);
check('has named recommendation', /(推荐|recommend)/i.test(brief) && /(命名|名称|style)/i.test(brief));
check('has closed token table', /(token|Token)/.test(brief) && /(颜色|color)/i.test(brief) && /(间距|spacing)/i.test(brief) && /(圆角|radius)/i.test(brief) && /(字体|font|type)/i.test(brief));
check('has do and dont list', /(do|应该|推荐)/i.test(brief) && /(don'?t|不要|禁止|避免)/i.test(brief));
check('has anti-AI-slop checklist', /(AI|模板化|套路|渐变|emoji)/i.test(brief));
check('no invented page code fences', !/```\s*(html|css)/i.test(brief));

process.exitCode = failures.length ? 1 : 0;
