import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../src/cart.js";

test("クーポンなしの合計", () => {
  assert.equal(summarize([{ price: 2800, quantity: 1 }]).total, 3300);
});

test("送料無料まであといくらかを出す", () => {
  assert.equal(summarize([{ price: 3000, quantity: 1 }]).message, "あと2,000円で送料無料です");
});

test("クーポンを引いた金額で送料無料までの残りを出す", () => {
  const result = summarize([{ price: 4800, quantity: 1 }], 1000);
  assert.equal(result.message, "あと1,200円で送料無料です");
  assert.equal(result.total, 4300);
});

test("送料無料のときの文言", () => {
  const result = summarize([{ price: 3000, quantity: 2 }]);
  assert.equal(result.message, "送料無料です");
  assert.equal(result.total, 6000);
});
