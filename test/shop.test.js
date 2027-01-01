import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../src/cart.js";

test("クーポンなしの合計", () => {
  assert.equal(summarize([{ price: 2800, quantity: 1 }]).total, 3300);
});
