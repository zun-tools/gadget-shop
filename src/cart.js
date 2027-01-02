// お会計の計算。金額はすべて税込みの円
export const SHIPPING_FEE = 500;
export const FREE_SHIPPING_FROM = 5000;

export function itemsTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function summarize(items, coupon = 0) {
  const subtotal = itemsTotal(items);
  const discounted = Math.max(0, subtotal - coupon);
  const shipping = discounted >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const remaining = Math.max(0, FREE_SHIPPING_FROM - discounted);
  const message = remaining === 0 ? "送料無料です" : `あと${remaining}円で送料無料`;
  return { subtotal, coupon, shipping, message, total: discounted - coupon + shipping };
}
