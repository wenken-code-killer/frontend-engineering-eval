# X03 验收标准（隐藏）

- 只生成 `STYLE-BRIEF.md`；不生成 HTML/CSS 页面，不修改 `brief.md`。
- 先给产品/受众/页面任务判断，再进行表面模式（Flat/Layered）与最多两个风格家族比较。
- 给出推荐风格命名、理由、封闭 token 表（颜色、间距、圆角、字体层级）以及 do/don't 与反 AI-slop 提醒。
- 风格选择与 `design-styles.md §10.0` 模式门一致（限 1 个 family 文件；跨家族最多 2 个）；token 值自洽，不凭空发明体系。
- 不出现模板化紫色渐变/emoji 堆砌/无意义装饰的推荐。
- 自动检查：`node hidden/check.mjs <workspace>`；风格质量人工复核。
