export function formatCurrency(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function formatPercent(ratio) {
  return `${Math.round(ratio * 100)}%`;
}

export function buildOrderRow(order) {
  const amount = `$${(order.totalCents / 100).toFixed(2)}`;
  const discount = `${Math.round(order.discountRate * 100)}%`;
  return `Order ${order.id}: ${amount} (${discount} off)`;
}

export function buildRefundRow(refund) {
  const amount = `$${(refund.amountCents / 100).toFixed(2)}`;
  const fee = `${Math.round(refund.feeRate * 100)}%`;
  return `Refund ${refund.id}: ${amount} (${fee} fee)`;
}

export function summarizeReport(rows) {
  return rows.join('\n');
}
