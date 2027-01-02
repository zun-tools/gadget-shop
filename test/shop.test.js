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

test("クーポンを引いても5000円未満なら送料を足す", () => {
  // 3000円 - 1000円 = 2000円。送料500円を足して2500円
  const result = summarize([{ price: 3000, quantity: 1 }], 1000);
  assert.equal(result.total, 2500);
  assert.equal(result.message, "あと3000円で送料無料");
});

test("合計がマイナスにならない", () => {
  // 500円 - 1000円 は0円にとまる。送料500円だけ払う
  assert.equal(summarize([{ price: 500, quantity: 1 }], 1000).total, 500);
});

test("クーポンを引いて5000円ちょうどなら送料無料", () => {
  const result = summarize([{ price: 5500, quantity: 1 }], 500);
  assert.equal(result.total, 5000);
  assert.equal(result.message, "送料無料です");
});

test("クーポンの後の商品代から、ポイントを引く", () => {
  // 3000円 - クーポン500円 - 300ポイント + 送料500円
  const result = summarize([{ price: 3000, quantity: 1 }], 500, 300);
  assert.equal(result.points, 300);
  assert.equal(result.total, 2700);
});

test("ポイントは送料には使えない", () => {
  const result = summarize([{ price: 500, quantity: 1 }], 400, 300);
  assert.equal(result.points, 100);
  assert.equal(result.total, 500);
});
