const { listOrders } = require('../../utils/data');

const STATUS_LABELS = { pending: '待支付', paid: '已支付', shipped: '已发货', refunded: '已退款' };

function mapOrder(o) {
  return {
    ...o,
    statusLabel: STATUS_LABELS[o.status],
    amountText: (o.amountCents / 100).toFixed(2),
  };
}

Page({
  data: {
    orders: [],
    page: 1,
    total: 0,
    loading: false,
    error: '',
    finished: false,
  },

  onLoad() {
    this.loadMore();
  },

  loadMore() {
    if (this.data.finished || this.data.loading) return;
    this.setData({ loading: true, error: '' });
    listOrders({ page: this.data.page, size: 8 })
      .then((res) => {
        const orders = this.data.orders.concat(res.items.map(mapOrder));
        this.setData({
          orders,
          total: res.total,
          page: this.data.page + 1,
          finished: orders.length >= res.total,
          loading: false,
        });
      })
      .catch(() => {
        // 健康形态：错误横幅 + 保留已加载数据
        this.setData({ loading: false, error: '加载失败，点击重试' });
      });
  },

  onRetry() {
    this.loadMore();
  },

  onReachBottom() {
    this.loadMore();
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id });
  },
});
