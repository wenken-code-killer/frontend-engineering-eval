export function lineTotal(priceCents, quantity) {
  return priceCents * quantity;
}

export function applyCoupon(subtotalCents, percentOff) {
  return subtotalCents * (1 - percentOff);
}
