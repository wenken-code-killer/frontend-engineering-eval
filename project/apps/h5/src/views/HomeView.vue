<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { mockFetchOrders, type MockOrder } from './api/data';

defineOptions({ name: 'HomeView' });

const orders = ref<MockOrder[]>([]);
const page = ref(1);
const total = ref(0);
const loading = ref(false);
const error = ref<string | null>(null);
const finished = ref(false);
let seq = 0;

async function loadMore() {
  if (finished.value || loading.value) return;
  const cur = ++seq;
  loading.value = true;
  error.value = null;
  try {
    const res = await mockFetchOrders({ page: page.value, size: 8 });
    if (cur !== seq) return;
    orders.value = orders.value.concat(res.items);
    total.value = res.total;
    page.value += 1;
    if (orders.value.length >= res.total) finished.value = true;
  } catch {
    if (cur !== seq) return;
    error.value = '加载失败，点击重试';
  } finally {
    if (cur === seq) loading.value = false;
  }
}

function retry() {
  void loadMore();
}

function onScroll() {
  const el = document.documentElement;
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 40) void loadMore();
}

function fmt(amountCents: number): string {
  return (amountCents / 100).toFixed(2);
}

const STATUS_LABELS: Record<string, string> = { pending: '待支付', paid: '已支付', shipped: '已发货', refunded: '已退款' };

onMounted(() => {
  void loadMore();
  window.addEventListener('scroll', onScroll);
});
</script>

<template>
  <div class="h5-home">
    <header class="h5-header">Gauge 移动端</header>
    <div v-if="error" class="h5-error" role="alert" data-testid="h5-error" @click="retry">{{ error }}</div>
    <ul class="h5-list" data-testid="h5-order-list">
      <li v-for="o in orders" :key="o.id" class="h5-card" :data-order-no="o.orderNo">
        <div class="h5-card-top">
          <span class="h5-order-no">{{ o.orderNo }}</span>
          <span class="h5-status" :data-status="o.status">{{ STATUS_LABELS[o.status] }}</span>
        </div>
        <div class="h5-card-mid">
          <span>{{ o.customer }}</span>
          <span class="h5-amount">¥{{ fmt(o.amountCents) }}</span>
        </div>
        <div class="h5-card-foot">{{ o.createdAt }}</div>
      </li>
    </ul>
    <div v-if="loading" class="h5-state" data-testid="h5-loading">加载中…</div>
    <div v-else-if="orders.length === 0 && !error" class="h5-state" data-testid="h5-empty">暂无订单</div>
    <div v-else-if="finished" class="h5-state">没有更多了</div>
    <nav class="h5-tabbar">
      <RouterLink to="/" class="h5-tab active">订单</RouterLink>
      <RouterLink to="/profile" class="h5-tab">我的</RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.h5-home {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  background: var(--g-muted, #f9fafb);
  padding-bottom: 60px;
}
.h5-header {
  position: sticky;
  top: 0;
  background: var(--g-surface, #fff);
  padding: 14px 16px;
  font-weight: 500;
  border-bottom: 1px solid var(--g-border, #e5e7eb);
  text-align: center;
  z-index: 10;
}
.h5-error {
  margin: 12px 16px;
  padding: 10px 14px;
  border: 1px solid var(--g-danger, #dc2626);
  border-radius: var(--g-radius-md, 8px);
  color: var(--g-danger, #dc2626);
  font-size: 13px;
  cursor: pointer;
}
.h5-list {
  list-style: none;
  margin: 12px 16px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.h5-card {
  background: var(--g-surface, #fff);
  border: 1px solid var(--g-border, #e5e7eb);
  border-radius: var(--g-radius-md, 8px);
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.h5-card-top,
.h5-card-mid {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}
.h5-amount {
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}
.h5-status {
  font-size: 12px;
  color: var(--g-primary, #2563eb);
}
.h5-card-foot {
  font-size: 11px;
  color: var(--g-text-muted, #6b7280);
}
.h5-state {
  text-align: center;
  color: var(--g-text-muted, #6b7280);
  font-size: 12px;
  padding: 16px 0;
}
.h5-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  background: var(--g-surface, #fff);
  border-top: 1px solid var(--g-border, #e5e7eb);
}
.h5-tab {
  flex: 1;
  text-align: center;
  padding: 14px 0;
  font-size: 13px;
  color: var(--g-text-muted, #6b7280);
  text-decoration: none;
}
.h5-tab.active {
  color: var(--g-primary, #2563eb);
}
</style>
