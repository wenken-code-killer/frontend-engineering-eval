const { getOrder } = require('../../utils/data');

const STATUS_LABELS = { pending: '待支付', paid: '已支付', shipped: '已发货', refunded: '已退款' };

Page({
  data: {
    order: null,
    amountText: '',
    statusLabel: '',
    loading: true,
    error: '',
  },

  onLoad(options) {
    getOrder(Number(options.id))
      .then((o) => {
        this.setData({
          order: o,
          statusLabel: STATUS_LABELS[o.status],
          amountText: (o.amountCents / 100).toFixed(2),
          loading: false,
        });
      })
      .catch(() => {
        this.setData({ loading: false, error: '订单不存在或已删除' });
      });
  },
});
