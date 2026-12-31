<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import GaugeDataTable, { type Column } from '@gauge/ui';
import { request } from '../api/client';
import type { Order } from '../api/orders';

const STATUS_LABELS: Record<Order['status'], string> = {
  pending: '待支付',
  paid: '已支付',
  shipped: '已发货',
  refunded: '已退款',
};

const columns: Column[] = [
  { key: 'orderNo', title: '订单号', width: '140px' },
  { key: 'customer', title: '客户' },
  { key: 'amount', title: '金额（元）', align: 'right', width: '110px' },
  { key: 'statusLabel', title: '状态', width: '90px' },
  { key: 'createdAt', title: '创建时间', width: '150px' },
];

const rows = ref<Order[]>([]);
const total = ref(0);
const page = ref(1);
const size = 10;
const keyword = ref('');
const statusFilter = ref<'' | Order['status']>('');
const loading = ref(false);
const errorText = ref<string | null>(null);

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / size)));

let reqSeq = 0;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

async function fetchOrders() {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = null;
  try {
    const res = await request<{ items: Order[]; total: number }>('GET', '/api/orders', {
      query: { page: page.value, size, keyword: keyword.value, status: statusFilter.value || undefined },
    });
    if (seq !== reqSeq) return; // 已有过期响应，丢弃
    rows.value = res.items.map((o) => ({ ...o, amount: (o.amountCents / 100).toFixed(2), statusLabel: STATUS_LABELS[o.status] }));
    total.value = res.total;
  } catch {
    if (seq !== reqSeq) return;
    errorText.value = '订单加载失败，请重试';
    rows.value = [];
    total.value = 0;
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

function onSearch() {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    page.value = 1;
    fetchOrders();
  }, 300);
}

function setStatus(v: string) {
  statusFilter.value = (v || '') as '' | Order['status'];
  page.value = 1;
  fetchOrders();
}

function goPage(p: number) {
  if (p < 1 || p > totalPages.value || p === page.value) return;
  page.value = p;
  fetchOrders();
}

onMounted(fetchOrders);
onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer);
});
</script>

<template>
  <section class="orders-page">
    <header class="orders-head">
      <h1 class="orders-title">订单管理</h1>
      <div class="orders-filters">
        <input
          v-model="keyword"
          type="search"
          placeholder="搜索订单号 / 客户"
          class="orders-search"
          data-testid="orders-search"
          @input="onSearch"
        />
        <select class="orders-status" data-testid="orders-status" :value="statusFilter" @change="setStatus(($event.target as HTMLSelectElement).value)">
          <option value="">全部状态</option>
          <option value="pending">待支付</option>
          <option value="paid">已支付</option>
          <option value="shipped">已发货</option>
          <option value="refunded">已退款</option>
        </select>
      </div>
    </header>

    <GaugeDataTable :columns="columns" :rows="rows" :loading="loading" :error-text="errorText" empty-text="没有匹配的订单">
      <template #footer>
        <div class="orders-pager" data-testid="orders-pager">
          <button type="button" :disabled="page <= 1" @click="goPage(page - 1)">上一页</button>
          <span>第 {{ page }} / {{ totalPages }} 页 · 共 {{ total }} 条</span>
          <button type="button" :disabled="page >= totalPages" @click="goPage(page + 1)">下一页</button>
        </div>
      </template>
    </GaugeDataTable>
  </section>
</template>

<style scoped>
.orders-page {
  display: flex;
  flex-direction: column;
  gap: var(--g-spacing-4);
}
.orders-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--g-spacing-3);
}
.orders-title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
}
.orders-filters {
  display: flex;
  gap: var(--g-spacing-2);
}
.orders-search,
.orders-status {
  padding: 7px 10px;
  border: 1px solid var(--g-border);
  border-radius: var(--g-radius-sm);
  background: var(--g-surface);
  color: var(--g-text);
  min-width: 0;
}
.orders-search:focus-visible,
.orders-status:focus-visible {
  outline: 2px solid var(--g-primary);
  outline-offset: 1px;
}
.orders-pager {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--g-spacing-3);
  font-size: 12px;
  color: var(--g-text-muted);
}
.orders-pager button {
  padding: 5px 10px;
  border: 1px solid var(--g-border);
  border-radius: var(--g-radius-sm);
  background: var(--g-surface);
  color: var(--g-text);
  cursor: pointer;
}
.orders-pager button:disabled {
  opacity: 0.5;
  cursor: default;
}
</style>
