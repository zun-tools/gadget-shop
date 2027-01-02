import test from "node:test";
import assert from "node:assert/strict";
import { usablePoints } from "../src/points.js";

test("持っている分より多くは使えない", () => {
  assert.equal(usablePoints(500, 3000, 300), 300);
});

test("商品代より多くは使えない", () => {
  assert.equal(usablePoints(300, 200, 300), 200);
});

test("マイナスのポイントは使えない", () => {
  assert.equal(usablePoints(-100, 3000, 300), 0);
});

test("使わないときは0ポイント", () => {
  assert.equal(usablePoints(0, 3000, 300), 0);
});
