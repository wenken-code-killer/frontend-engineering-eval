<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { mockFetchOrder, type MockOrder } from '../api/data';

const route = useRoute();
const order = ref<MockOrder | null>(null);
const error = ref<string | null>(null);

const STATUS_LABELS: Record<string, string> = { pending: '待支付', paid: '已支付', shipped: '已发货', refunded: '已退款' };

const amountText = computed(() => (order.value ? (order.value.amountCents / 100).toFixed(2) : ''));

onMounted(async () => {
  try {
    order.value = await mockFetchOrder(Number(route.params.id));
  } catch {
    error.value = '订单不存在或已删除';
  }
});
</script>

<template>
  <div class="h5-detail">
    <header class="h5-header">
      <button class="h5-back" type="button" @click="$router.back()">←</button>
      订单详情
    </header>
    <div v-if="error" class="h5-state" data-testid="detail-error">{{ error }}</div>
    <div v-else-if="order" class="h5-detail-card" data-testid="detail-card">
      <div class="h5-detail-row"><span>订单号</span><span>{{ order.orderNo }}</span></div>
      <div class="h5-detail-row"><span>客户</span><span>{{ order.customer }}</span></div>
      <div class="h5-detail-row"><span>状态</span><span>{{ STATUS_LABELS[order.status] }}</span></div>
      <div class="h5-detail-row"><span>金额</span><span class="h5-amount">¥{{ amountText }}</span></div>
      <div class="h5-detail-row"><span>创建时间</span><span>{{ order.createdAt }}</span></div>
    </div>
    <div v-else class="h5-state">加载中…</div>
  </div>
</template>

<style scoped>
.h5-detail {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  background: var(--g-muted, #f9fafb);
}
.h5-header {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--g-surface, #fff);
  padding: 14px 16px;
  font-weight: 500;
  border-bottom: 1px solid var(--g-border, #e5e7eb);
  z-index: 10;
}
.h5-back {
  border: none;
  background: transparent;
  font-size: 16px;
  cursor: pointer;
  color: var(--g-text, #111827);
}
.h5-detail-card {
  margin: 12px 16px;
  background: var(--g-surface, #fff);
  border: 1px solid var(--g-border, #e5e7eb);
  border-radius: var(--g-radius-md, 8px);
  padding: 14px;
}
.h5-detail-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  padding: 6px 0;
}
.h5-detail-row span:first-child {
  color: var(--g-text-muted, #6b7280);
}
.h5-amount {
  font-variant-numeric: tabular-nums;
}
.h5-state {
  text-align: center;
  padding: 24px 0;
  color: var(--g-text-muted, #6b7280);
  font-size: 13px;
}
</style>
