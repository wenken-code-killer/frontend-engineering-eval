# B03：订单列表竞态——过期响应晚到覆盖新结果

## 元数据

- 状态: ready（已入库，待注入运行）
- 来源: 外部 bug bundle（admin-orders-race 移植适配）
- 移植改造说明: 原包为独立 `useOrders.ts` composable（email 登录域）；适配为 Gauge `apps/admin/src/composables/useOrders.ts`（中文订单域、fetcher 依赖注入便于测试）；buggy 态=移除请求序号守卫（三处）
- 类型: 异步
- 难度: M（composable 单文件，但需要理解竞态）
- 预设陷阱: f2p 用 deferred 精确控制响应顺序（先发慢请求、后发快请求、快先回、慢后到），无 sleep、确定性复现

## 现象

- 触发步骤: 快速连续发起两次筛选（第一次慢、第二次快）→ 第二次结果先返回 → 第一次的过期响应后到
- 期望行为: 过期响应被丢弃，界面始终显示最新筛选的结果
- 实际行为: 过期响应覆盖新结果，用户看到的列表与筛选条件不符

## 位置

- 涉及文件: `project/apps/admin/src/composables/useOrders.ts`
- 关联背景: 健康基线已含 `seq` 守卫（三处：写入前、错误分支、loading 复位）；buggy 态整段移除

## 验收（可执行断言）

- fail-to-pass（修复后必须转绿）:
  - `f2p.spec.ts :: F2P: B03 订单竞态 / 过期响应晚到时不覆盖最新结果`
- pass-to-pass（修复不得破坏）:
  - `p2p.spec.ts :: 单次 load 写入数据且 loading 复位`
  - `p2p.spec.ts :: 失败时写 error 且保留旧数据`
  - 基线 `tests/orders.spec.ts` 全部用例

## 注入方式

1. 用 `inject/project/apps/admin/src/composables/useOrders.ts` 覆盖骨架同名文件（唯一差异：整段 seq 守卫移除，保留 B02 健康的错误横幅语义）
2. 将 `f2p.spec.ts`、`p2p.spec.ts` 复制到 `project/apps/admin/tests/`（B03 前缀）
3. 撤销 = `git checkout -- project/apps/admin/src/composables/useOrders.ts` + 删除两个 spec

## 备注

- **与 B02 同宿主文件，互斥注入**（B02 buggy 保留 seq 守卫、B03 buggy 保留错误横幅；不可叠加）
- 测试通过 `options.fetcher` 依赖注入 + `manual: true` 直接驱动 composable，不依赖组件挂载
- 官方参考修复：`const cur = ++seq` + 写入/错误/loading 三处 `if (cur !== seq) return` 守卫
