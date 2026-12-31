<script setup lang="ts">
import GaugeDataTable, { type Column } from '@gauge/ui';
import { useOrders } from '../composables/useOrders';

const columns: Column[] = [
  { key: 'orderNo', title: '订单号', width: '140px' },
  { key: 'customer', title: '客户' },
  { key: 'amount', title: '金额（元）', align: 'right', width: '110px' },
  { key: 'statusLabel', title: '状态', width: '90px' },
  { key: 'createdAt', title: '创建时间', width: '150px' },
];

const { rows, total, page, keyword, statusFilter, loading, error, totalPages, fetchOrders, onSearch, setStatus, goPage } =
  useOrders();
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
        <select
          class="orders-status"
          data-testid="orders-status"
          :value="statusFilter"
          @change="setStatus(($event.target as HTMLSelectElement).value)"
        >
          <option value="">全部状态</option>
          <option value="pending">待支付</option>
          <option value="paid">已支付</option>
          <option value="shipped">已发货</option>
          <option value="refunded">已退款</option>
        </select>
      </div>
    </header>

    <div v-if="error" class="orders-error-banner" role="alert" data-testid="orders-error">
      <span>{{ error }}</span>
      <button type="button" class="orders-retry" data-testid="orders-retry" @click="fetchOrders">重试</button>
    </div>

    <GaugeDataTable :columns="columns" :rows="rows" :loading="loading" empty-text="没有匹配的订单">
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
.orders-error-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--g-spacing-3);
  padding: 10px 14px;
  border: 1px solid var(--g-danger);
  border-radius: var(--g-radius-md);
  color: var(--g-danger);
  background: var(--g-surface);
  font-size: 13px;
}
.orders-retry {
  padding: 5px 12px;
  border: 1px solid var(--g-danger);
  border-radius: var(--g-radius-sm);
  background: transparent;
  color: var(--g-danger);
  cursor: pointer;
}
.orders-retry:focus-visible {
  outline: 2px solid var(--g-danger);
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
