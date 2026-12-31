export function createOrders(count = 5000) {
  return Array.from({ length: count }, (_, index) => ({
    id: `ORD-${String(index + 1).padStart(5, '0')}`,
    customer: `Customer ${index + 1}`,
    amountCents: 1000 + ((index * 137) % 90000),
    status: ['paid', 'pending', 'shipped'][index % 3],
  }));
}
