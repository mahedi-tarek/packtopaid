import test from "node:test";
import assert from "node:assert/strict";
import { number, formulas as f } from "./math.mjs";
import { tools } from "./catalog.mjs";
test("worked examples", () => {
  const expected = [
    [1700, 170],
    [135, 1365],
    [10000, 5],
    [80, 100, 10],
    [2.5, 20000],
  ];
  tools.forEach(([slug, , , fields], i) =>
    assert.deepEqual(f[slug](fields.map((row) => row[1])), expected[i]),
  );
});
test("numeric formats", () => {
  assert.equal(number("১,২৩,৪৫৬.৭৫"), 123456.75);
  for (const n of ["", "-12", "1,3", "2.456", "1.2"])
    assert.equal(number(n, true), null);
});
test("undefined ratios and excessive rates", () => {
  assert.deepEqual(f["break-even-roas"]([123, 25000, 4000, 1000]), [
    null,
    -29877,
  ]);
  assert.deepEqual(f["delivery-success"]([0, 0, 1]), [null, 0, 1]);
  assert.deepEqual(f["facebook-ads-profit"]([100, 25, 0, 0, 0, 0]), [75, null]);
  assert.equal(f["courier-charge"]([100, 1, 0, 101, 0]), "percent");
});
