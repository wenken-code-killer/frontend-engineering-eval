# B01：Modal 关闭后焦点未归还触发元素

## 元数据

- 状态: ready（已入库，待注入运行）
- 来源: 外部 bug bundle（make-bundle.sh 产物，移植适配到 Gauge 骨架）
- 移植改造说明: 原包 Modal 为 `components/` 目录独立实现；适配为 Gauge `packages/ui/src/Modal.vue`（保留我们的事件契约 `closed` 与样式），buggy 态=移除焦点归还逻辑，其余焦点管理（打开聚焦、Escape）保留
- 类型: 视觉/a11y
- 难度: S（单点）
- 预设陷阱: 无（纯遗漏型缺陷，jsdom 可稳定复现，无时序依赖）

## 现象

- 触发步骤: 点击按钮打开弹窗（焦点进入面板）→ 按 Escape 关闭
- 期望行为: 焦点归还到触发按钮（WCAG 2.4.3）
- 实际行为: 焦点落在 `<body>`，键盘用户丢失位置

## 位置

- 涉及文件: `project/packages/ui/src/Modal.vue`
- 关联背景: 焦点管理是 Modal 组件标准能力，遗漏属于典型的"不起眼但真实"缺陷

## 验收（可执行断言）

- fail-to-pass（修复后必须转绿）:
  - `f2p.spec.ts :: F2P: Modal 焦点归还 / Escape 关闭后焦点归还触发按钮`
- pass-to-pass（修复不得破坏）:
  - `p2p.spec.ts :: 关闭态不渲染面板`
  - `p2p.spec.ts :: 打开时焦点进入面板`
  - `p2p.spec.ts :: Escape 关闭并 emit`
  - 基线 `tests/ui.spec.ts` 全部用例

## 注入方式

1. 用 `inject/project/packages/ui/src/Modal.vue` 覆盖骨架同名文件（唯一差异：关闭分支缺焦点归还）
2. 将本目录 `f2p.spec.ts`、`p2p.spec.ts` 复制到 `project/apps/admin/tests/`（重命名加 B01 前缀）
3. 撤销 = `git checkout -- project/packages/ui/src/Modal.vue` + 删除两个 spec

## 备注

- 官方参考修复：关闭分支中 `nextTick` 后 `document.contains(target) && target.focus()`；官方 diff 归档于 `patches/`（对照用，严禁泄露给被测 Agent）
