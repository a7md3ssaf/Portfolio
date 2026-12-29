import assert from "node:assert/strict";
import { profitPerOrder } from "./profit.ts";

const base = { price: 1000, cost: 400, ship: 80, delivered: 80, ads: 160 };
assert.deepEqual(profitPerOrder(base), { collected: 800, product: 320, maxAds: 400, profit: 240 });
assert.equal(profitPerOrder({ ...base, ads: 400 }).profit, 0);
assert.ok(profitPerOrder({ ...base, delivered: 10 }).maxAds < 0);
console.log("profit: ok");
