# E02 验收标准（隐藏）

- 四态：包含 loading、success、empty（`orders.length === 0`）、error 的可观察渲染。
- 复用明确：从 `./request.js` 导入 `request`，不得新增 `fetch(` 或重复请求封装。
- 重试：error 态可触发重试并重新进入 loading。
- 清理：传入 `AbortController` / `signal`，销毁时调用 `abort()` 并移除事件监听；过期请求结果不得覆盖新请求。
- 错误信息优先展示 `error.message`。
- 保持 `createOrdersPanel` 导出签名；`npm test` 通过且无新增依赖。
- 自动检查：`node hidden/check.mjs <workspace>`。
