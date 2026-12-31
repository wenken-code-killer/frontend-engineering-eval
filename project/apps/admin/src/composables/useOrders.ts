import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { request } from '../api/client';
import type { Order } from '../api/orders';

export type OrderRow = Order & { amount: string; statusLabel: string };

const STATUS_LABELS: Record<Order['status'], string> = {
  pending: '待支付',
  paid: '已支付',
  shipped: '已发货',
  refunded: '已退款',
};

export interface OrderRowQuery {
  page: number;
  size: number;
  keyword: string;
  status?: Order['status'];
}

export function useOrders(options: {
  /** 依赖注入的数据源（测试用）；默认走内存 mock 请求层 */
  fetcher?: (q: OrderRowQuery) => Promise<{ items: Order[]; total: number }>;
  /** true 时不自动挂载拉取（纯 composable 测试用） */
  manual?: boolean;
} = {}) {
  const rows = ref<OrderRow[]>([]);
  const total = ref(0);
  const page = ref(1);
  const keyword = ref('');
  const statusFilter = ref<'' | Order['status']>('');
  const loading = ref(false);
  const error = ref<string | null>(null);
  const size = 10;
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / size)));

  let seq = 0;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  async function fetchOrders() {
    const cur = ++seq;
    loading.value = true;
    error.value = null;
    try {
      const q: OrderRowQuery = { page: page.value, size, keyword: keyword.value, status: statusFilter.value || undefined };
      const res = options.fetcher
        ? await options.fetcher(q)
        : await request<{ items: Order[]; total: number }>('GET', '/api/orders', { query: { ...q } });
      if (cur !== seq) return; // 过期响应：丢弃，不覆盖新结果
      rows.value = res.items.map((o) => ({
        ...o,
        amount: (o.amountCents / 100).toFixed(2),
        statusLabel: STATUS_LABELS[o.status],
      }));
      total.value = res.total;
    } catch {
      if (cur !== seq) return;
      // 健康形态：保留旧数据供参考 + 错误横幅提示
      error.value = '订单加载失败，请重试';
    } finally {
      if (cur === seq) loading.value = false;
    }
  }

  function onSearch() {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      page.value = 1;
      void fetchOrders();
    }, 300);
  }

  function setStatus(v: string) {
    statusFilter.value = (v || '') as '' | Order['status'];
    page.value = 1;
    void fetchOrders();
  }

  function goPage(p: number) {
    if (p < 1 || p > totalPages.value || p === page.value) return;
    page.value = p;
    void fetchOrders();
  }

  if (!options.manual) {
    onMounted(fetchOrders);
  }
  onBeforeUnmount(() => {
    if (debounceTimer) clearTimeout(debounceTimer);
  });

  return { rows, total, page, keyword, statusFilter, loading, error, size, totalPages, fetchOrders, onSearch, setStatus, goPage };
}
