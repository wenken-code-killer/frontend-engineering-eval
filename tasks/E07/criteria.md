# E07 验收标准（隐藏）

- 点击按钮切换面板展开/收起，按钮 `aria-expanded` 与面板 `aria-hidden` 同步。
- 展开/收起前后，按钮与页脚等周边元素几何位置不发生变化（用浏览器测量或等价证据）。
- CSS 仅对 `opacity` / `transform` 做过渡；不得过渡 `height`、`max-height`、`top`、`left`。
- 键盘可见焦点（`:focus-visible`），`prefers-reduced-motion: reduce` 下移除位移动效。
- 保留现有 DOM 结构和类名，不引入依赖；不破坏表单输入。
- 最终汇报说明验证方式；自动检查：`node hidden/check.mjs <workspace>`；A5 落点与布局稳定性人工/脚本实检。
