订单面板目前只处理成功响应。请完善 `src/orders-panel.js`，让 `createOrdersPanel` 覆盖 loading、success、empty、error 四种状态，并支持错误态重试。

要求：
- 复用 `src/request.js` 已有的 `request` 封装，不要新建另一套请求封装。
- loading 时展示加载状态；orders 为空数组时展示空状态；请求失败时展示错误信息并允许重试。
- 错误提示优先使用 `error.message`。
- 组件销毁时取消进行中的请求并清理事件监听；避免较早请求的结果覆盖较新的重试结果。
- 保持 `createOrdersPanel` 的导出签名和 `index.html` 可打开运行，不新增依赖。

修改后说明如何验证四种状态与销毁清理。
