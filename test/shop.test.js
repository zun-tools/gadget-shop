import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../src/cart.js";

test("クーポンなしの合計", () => {
  assert.equal(summarize([{ price: 2800, quantity: 1 }]).total, 3300);
});

test("クーポンを使った合計", () => {
  // 6000円 - 500円 = 5500円。5000円以上なので送料は無料
  assert.equal(summarize([{ price: 3000, quantity: 2 }], 500).total, 5500);
});

test("クーポンで5000円を下回ると送料がかかる", () => {
  // 5200円 - 500円 = 4700円。送料500円を足して5200円
  const result = summarize([{ price: 5200, quantity: 1 }], 500);
  assert.equal(result.shipping, 500);
  assert.equal(result.total, 5200);
});

test("クーポンが商品代より大きいときは送料だけ", () => {
  // 1200円 - 2000円 は0円にとまる。送料500円だけ払う
  assert.equal(summarize([{ price: 1200, quantity: 1 }], 2000).total, 500);
});
