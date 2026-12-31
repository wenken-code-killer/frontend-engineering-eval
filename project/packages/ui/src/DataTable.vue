<script setup lang="ts">
export interface Column {
  key: string;
  title: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

withDefaults(
  defineProps<{
    columns: Column[];
    rows: Array<Record<string, unknown>>;
    loading?: boolean;
    errorText?: string | null;
    emptyText?: string;
    rowKey?: string;
  }>(),
  {
    loading: false,
    errorText: null,
    emptyText: '暂无数据',
    rowKey: 'id',
  },
);
</script>

<template>
  <div class="g-table-wrap">
    <div v-if="loading" class="g-table-state" role="status" data-testid="table-loading">加载中…</div>
    <div v-else-if="errorText" class="g-table-state g-table-error" role="alert" data-testid="table-error">
      {{ errorText }}
      <slot name="error-retry" />
    </div>
    <div v-else-if="rows.length === 0" class="g-table-state" data-testid="table-empty">{{ emptyText }}</div>
    <table v-else class="g-table" data-testid="table-body">
      <thead>
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            :style="{ width: col.width, textAlign: col.align || 'left' }"
            scope="col"
          >
            {{ col.title }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="String(row[rowKey])">
          <td
            v-for="col in columns"
            :key="col.key"
            :style="{ textAlign: col.align || 'left' }"
          >
            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="$slots.footer" class="g-table-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.g-table-wrap {
  width: 100%;
  overflow-x: auto;
}
.g-table-state {
  padding: 40px 16px;
  text-align: center;
  color: var(--g-text-muted, #6b7280);
  border: 1px dashed var(--g-border, #e5e7eb);
  border-radius: var(--g-radius-md, 8px);
}
.g-table-error {
  color: var(--g-danger, #dc2626);
  border-color: var(--g-danger, #dc2626);
}
.g-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.g-table th,
.g-table td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--g-border, #e5e7eb);
  white-space: nowrap;
}
.g-table th {
  font-weight: 500;
  color: var(--g-text-muted, #6b7280);
  background: var(--g-muted, #f9fafb);
}
.g-table tbody tr:hover {
  background: var(--g-hover, #f3f4f6);
}
.g-table-footer {
  padding: 10px 0;
}
</style>
