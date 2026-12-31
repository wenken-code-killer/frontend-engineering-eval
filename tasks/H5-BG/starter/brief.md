# 博客文章素材

站点名：慢速编译
文章标题：为什么我们把表格改成了虚拟滚动
作者：林澈
发布日期：2026-12-18
预计阅读：6 分钟

可展开的小节提纲：
1. 问题：5000 行表格为什么卡
2. 误区：不是所有卡顿都该归咎于数据量
3. 实现：固定行高、窗口切片与滚动锚点
4. 代价：可访问性、复制粘贴与测试策略
5. 结论：什么时候不该虚拟化

代码块示例：

```js
const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
const visible = rows.slice(startIndex, startIndex + visibleCount + overscan * 2);
```

引用：性能优化不是让数字变好看，而是让交互保持可预测。
