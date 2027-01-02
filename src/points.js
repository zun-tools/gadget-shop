// 架空のポイント。1ポイントは1円
export const OWNED_POINTS = 300;

// 使えるポイントの数。持っている分と、商品代を超えない
export function usablePoints(requested, price, owned = OWNED_POINTS) {
  return Math.max(0, Math.min(requested, owned, price));
}
