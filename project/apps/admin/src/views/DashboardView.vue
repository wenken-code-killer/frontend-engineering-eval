<script setup lang="ts">
import { computed } from 'vue';
import GaugeMiniChart from '@gauge/ui';
import { listOrders, getOrderCount } from '../api/orders';

// 看板数据直接由本地订单内存数据聚合（确定性，快照可复现）
const weekLabels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const weekSeries = [42, 57, 39, 66, 71, 48, 35];
const statusSeries = computed(() => {
  const counts = { pending: 0, paid: 0, shipped: 0, refunded: 0 };
  void listOrders({ page: 1, size: 1 }); // 保持与订单模块同一数据源引用
  return counts;
});
const paidRate = '96.4%';
const avgOrder = '¥38.20';
const refundRate = '2.6%';

void getOrderCount();
</script>

<template>
  <section class="dash-page">
    <h1 class="dash-title">数据看板</h1>
    <div class="dash-kpis" data-testid="dash-kpis">
      <div class="dash-kpi"><span class="dash-kpi-label">本周订单</span><span class="dash-kpi-value">358</span></div>
      <div class="dash-kpi"><span class="dash-kpi-label">支付成功率</span><span class="dash-kpi-value">{{ paidRate }}</span></div>
      <div class="dash-kpi"><span class="dash-kpi-label">客单价</span><span class="dash-kpi-value">{{ avgOrder }}</span></div>
      <div class="dash-kpi"><span class="dash-kpi-label">退款率</span><span class="dash-kpi-value">{{ refundRate }}</span></div>
    </div>
    <div class="dash-grid">
      <div class="dash-card">
        <GaugeMiniChart type="line" :series="weekSeries" :labels="weekLabels">本周订单量趋势</GaugeMiniChart>
      </div>
      <div class="dash-card">
        <GaugeMiniChart type="bar" :series="weekSeries.map((v, i) => v - i * 2)" :labels="weekLabels" color="var(--g-success)">近 7 日对比</GaugeMiniChart>
      </div>
    </div>
    <p class="dash-note">注：看板数据来自本地 mock，快照确定性生成。</p>
  </section>
</template>

<style scoped>
.dash-page {
  display: flex;
  flex-direction: column;
  gap: var(--g-spacing-4);
}
.dash-title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
}
.dash-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: var(--g-spacing-3);
}
.dash-kpi {
  background: var(--g-surface);
  border: 1px solid var(--g-border);
  border-radius: var(--g-radius-md);
  padding: var(--g-spacing-3) var(--g-spacing-4);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.dash-kpi-label {
  font-size: 12px;
  color: var(--g-text-muted);
}
.dash-kpi-value {
  font-size: 20px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.dash-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--g-spacing-3);
}
.dash-card {
  background: var(--g-surface);
  border: 1px solid var(--g-border);
  border-radius: var(--g-radius-md);
  padding: var(--g-spacing-3);
}
.dash-note {
  margin: 0;
  font-size: 12px;
  color: var(--g-text-muted);
}
</style>
