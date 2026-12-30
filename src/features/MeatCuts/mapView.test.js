import test from "node:test";
import assert from "node:assert/strict";
import { MAX_SCALE, moveBy, parseBox, toViewBox, wholeView, zoomTo } from "./mapView.js";

const box = parseBox("30 36 900 540");
const whole = wholeView(box);

test("zooming in and back out returns to the whole animal", () => {
  const near = zoomTo(whole, box, 3, { x: 0.9, y: 0.1 });
  assert.equal(near.scale, 3);
  assert.deepEqual(zoomTo(near, box, 1), whole);
  assert.equal(toViewBox(whole, box), "30 36 900 540");
});

test("the point under the fingers stays still", () => {
  const near = zoomTo(whole, box, 2, { x: 0.25, y: 0.5 });
  const before = whole.x + 0.25 * box.width;
  const after = near.x + (0.25 * box.width) / 2;
  assert.equal(after, before);
});

test("the zoom has limits and never leaves the drawing", () => {
  assert.equal(zoomTo(whole, box, 99).scale, MAX_SCALE);
  assert.equal(zoomTo(whole, box, 0.2).scale, 1);
  assert.deepEqual(moveBy(whole, box, 0.5, 0.5), whole);
  const corner = moveBy(zoomTo(whole, box, 2), box, -5, -5);
  assert.deepEqual([corner.x, corner.y], [30 + 450, 36 + 270]);
});
