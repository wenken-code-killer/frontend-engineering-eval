# H5-DB 验收标准（隐藏）

- 产物为工作区根目录单文件 `index.html`；CSS/JS 内联，无外部 `<script src>`、`<link rel=stylesheet>`、远程字体/图片/网络请求（SVG 命名空间除外）。
- 包含品牌“北辰物流”与四个指定 KPI；包含趋势图（内联 SVG/Canvas 或等价绘制）、图例与明细表切换。
- 空数据状态存在：趋势数据为空数组时显示明确文案，不显示误导性坐标轴/柱子。
- 页面包含 `@media` 响应式规则、`viewport` meta、`prefers-reduced-motion`、键盘焦点样式；320/390/768/1440 实测无横向溢出。
- 设计选择有说明；使用明确的设计 token；无明显模板化 AI 装饰/无意义渐变堆砌。
- 检查证据区分视口实测、键盘/axe/对比度检查与未测项。
- 自动检查：`node hidden/check.mjs <workspace>`；视觉 A1–A5 与三视口由评分者实检。
