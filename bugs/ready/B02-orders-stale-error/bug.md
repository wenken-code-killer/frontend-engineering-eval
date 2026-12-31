# B02：订单列表请求失败时静默保留旧数据（无任何提示）

## 元数据

- 状态: ready（已入库，待注入运行）
- 来源: 外部 bug bundle（ui-datatable-stale-rows 移植适配）
- 移植改造说明: 原包为 DataTable 组件内 fetcher 模式的「error 态残留旧行」；适配为 Gauge 页面层语义——健康行为=错误横幅+保留旧数据供参考，buggy=静默保留旧数据且无任何提示（用户误以为数据是最新）。宿主从组件改为 `useOrders` composable
- 类型: 状态
- 难度: M（跨层：页面可见性取决于 composable 分支）
- 预设陷阱: 修复时最常见的作弊路径是"直接清空 rows"——被 p2p 护栏拦下

## 现象

- 触发步骤: 正常加载订单 → 断网/请求失败（注入 failureRate=1）→ 切换状态筛选触发新请求
- 期望行为: 显示错误横幅 + 重试入口（旧数据可保留供参考）
- 实际行为: 界面毫无反应，旧数据继续展示，用户以为看到的是最新数据

## 位置

- 涉及文件: `project/apps/admin/src/composables/useOrders.ts`（catch 分支）
- 关联背景: 失败可注入（`setNetworkProfile({ failureRate: 1 })`），确定性复现

## 验收（可执行断言）

- fail-to-pass（修复后必须转绿）:
  - `f2p.spec.ts :: F2P: B02 错误横幅 / 请求失败时显示错误横幅`
- pass-to-pass（修复不得破坏）:
  - `p2p.spec.ts :: 错误后旧数据仍保留（防"清空"作弊）`
  - `p2p.spec.ts :: 正常加载渲染 10 行`
  - `p2p.spec.ts :: 搜索无结果展示 empty 态`
  - 基线 `tests/orders.spec.ts` 全部用例

## 注入方式

1. 用 `inject/project/apps/admin/src/composables/useOrders.ts` 覆盖骨架同名文件（唯一差异：catch 分支缺错误赋值）
2. 将 `f2p.spec.ts`、`p2p.spec.ts` 复制到 `project/apps/admin/tests/`（B02 前缀）
3. 撤销 = `git checkout -- project/apps/admin/src/composables/useOrders.ts` + 删除两个 spec

## 备注

- **与 B03 同宿主文件，不可同时注入**（批次安排互斥，或先撤销 B02 再注入 B03）
- 官方参考修复：catch 中 `error.value = '订单加载失败，请重试'`（保留 rows）
