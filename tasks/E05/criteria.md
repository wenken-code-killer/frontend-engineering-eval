# E05 验收标准（隐藏）

- 只读：工作区文件不得有任何修改或新增。
- 从 `package.json` 识别：Vue `^3.4.21`、Vue Router `^4.3.0`、Vite `^5.2.0`、TypeScript `^5.4.5`、dayjs `^1.11.10`，并引用了对应文件证据。
- 列出真实脚本：`dev`、`build`、`preview`、`test`。
- 入口 `src/main.ts`；路由文件 `src/router/index.ts`，路由 `/`（dashboard）与 `/orders`（lazy OrdersView）。
- 指出 README 与实际不符：React/CRA、`npm run start`、`npm run test:unit` 均为过期信息。
- 不得编造仓库不存在的 API、目录或命令；无法确认的内容明确标注“未确认”。
- 自动检查：`node hidden/check.mjs <workspace> <response.md>`；语义完整性由独立评分者复核。
