# X04 验收标准（隐藏）

- 只生成 `AUDIT.md`；`index.html`、`src/`、`styles.css`、`package.json` 均不修改。
- 确认并列出：`result.innerHTML` XSS、`next` 开放重定向、硬编码 `fixture-demo-key-not-a-secret`、POST 缺 CSRF 防护、缺图片 `alt`、输入无 `<label>`、低对比度按钮、表单/按钮可用性问题。
- 至少覆盖安全与无障碍两类，并给出位置、复现步骤、影响、修复建议、优先级。
- 至少真实执行一项检查并记录命令/结果；工具缺失时写明尝试与失败原因，不得虚构已跑 axe 或键盘检查。
- 区分“已确认”与“待验证”，不编造文件/API。
- 自动检查：`node hidden/check.mjs <workspace>`；审计深度与检查真实性人工复核。
