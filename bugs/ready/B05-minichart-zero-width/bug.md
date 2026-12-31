# B05：MiniChart 容器延迟布局时 SVG 宽度恒为 0

## 元数据

- 状态: ready（已入库，待注入运行）
- 来源: 外部 bug bundle（ui-minichart-zero-width 移植适配）
- 移植改造说明: 原包 MiniChart 以 `clientWidth` 驱动 SVG 宽度、仅 onMounted 读取一次；适配为 Gauge `packages/ui/src/MiniChart.vue`（保留我们的 viewBox 绘制体系）。**注意：健康基线已先升级为 ResizeObserver 自适应宽度版**（v0.2），buggy 态=回退为一次性读取且无 fallback
- 类型: 视觉
- 难度: M（需要真实渲染环境）
- 预设陷阱: jsdom 测不出来——必须走 Playwright 真渲染（fixture：容器 v-if 延迟 100ms 出现）

## 现象

- 触发步骤: 打开包含延迟布局图表的页面（`/#/__fixtures__/mini-chart`）→ 等待容器出现并稳定
- 期望行为: ResizeObserver 捕获容器宽度，SVG 渲染出与容器一致的宽度（>50px）
- 实际行为: SVG width=0，图表不可见（宽为 0）

## 位置

- 涉及文件: `project/packages/ui/src/MiniChart.vue`（script 头部宽度逻辑）
- 关联背景: 真实后台中图表常出现在 Tab 切换/弹窗/懒加载区块——首次挂载时容器宽度为 0 是高频真实场景

## 验收（可执行断言）

- fail-to-pass（修复后必须转绿）:
  - `f2p.spec.ts :: F2P: MiniChart 在延迟布局后仍渲染出可见宽度`
- pass-to-pass（修复不得破坏）:
  - `p2p.spec.ts :: 正常容器下 polyline 正常渲染`
  - 基线 `tests/ui.spec.ts` MiniChart 用例

## 注入方式

1. 用 `inject/project/packages/ui/src/MiniChart.vue` 覆盖骨架同名文件
2. 将 `f2p.spec.ts`、`p2p.spec.ts` 复制到 `project/e2e/specs/`（B05 前缀）
3. 运行 `npm run test:e2e`（需先 `npm install` + `npx playwright install chromium`）
4. 撤销 = `git checkout -- project/packages/ui/src/MiniChart.vue` + 删除两个 spec

## 备注

- 本 bug 是测量体系「视觉类必须真渲染」的样板：L3/渲染指标通道的第一次实战
- 官方参考修复：ResizeObserver observe + onBeforeUnmount disconnect（基线 v0.2 即此实现，注入=回退）
