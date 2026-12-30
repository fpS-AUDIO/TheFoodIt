import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import beef from "./animals/beef.js";
import pork from "./animals/pork.js";
import { calculateYield } from "./meatYield.js";

const animals = [beef, pork].map((animal) => ({
  ...animal,
  texts: JSON.parse(
    readFileSync(
      new URL(`../../i18n/meatCuts/${animal.id}.it.json`, import.meta.url),
      "utf8"
    )
  ),
}));

for (const { id: animal, cuts, texts } of animals) {
  test(`${animal}: every cut on the map has its texts, and the other way round`, () => {
    const ids = cuts.map(({ id }) => id);
    assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual([...ids].sort(), Object.keys(texts).sort());
    for (const id of ids) {
      const { name, where, cooking, dishes } = texts[id];
      assert.ok(name && where && cooking && dishes.length > 0, id);
    }
  });

  test(`${animal}: the alternatives exist, are other cuts and not of a higher category`, () => {
    for (const cut of cuts)
      for (const id of cut.alternatives) {
        const other = cuts.find((item) => item.id === id);
        assert.ok(other && id !== cut.id, `${cut.id} > ${id}`);
        if (cut.category) assert.ok(other.category >= cut.category, `${cut.id} > ${id}`);
      }
  });
}

test("yield test: waste, cooking loss and real cost per kg", () => {
  const result = calculateYield({ bought: "5", clean: "4", cooked: "3", price: "12" });
  assert.equal(result.waste.toFixed(4), "20.0000");
  assert.equal(result.cookingLoss, 25);
  assert.equal(result.cleanPrice, 15);
  assert.equal(result.cookedPrice, 20);
});

test("yield test: empty or impossible weights give no result", () => {
  const empty = calculateYield({ bought: "", clean: "", cooked: "", price: "" });
  assert.deepEqual(empty, {
    isWrong: false, waste: null, cookingLoss: null, cleanPrice: null, cookedPrice: null,
  });
  const wrong = calculateYield({ bought: "2", clean: "3", cooked: "", price: "10" });
  assert.equal(wrong.isWrong, true);
  assert.equal(wrong.waste, null);
  assert.equal(calculateYield({ bought: ".", clean: "1", cooked: "", price: "" }).waste, null);
});
