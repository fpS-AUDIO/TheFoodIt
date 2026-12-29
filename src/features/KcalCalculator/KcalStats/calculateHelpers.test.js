import test from "node:test";
import assert from "node:assert/strict";
import { calculateStats } from "./calculateHelpers.js";

const person = { gender: "male", height: 180, weight: 80, age: 40, pal: 1.55 };

test("the daily need is BMR x activity, with nothing added for digestion", () => {
  const stats = calculateStats({ ...person, goal: "maintenance" });
  assert.equal(stats.bmr, 1730);
  assert.equal(stats.tdee, 1730 * 1.55);
  assert.equal(stats.goalKcal, stats.tdee);
});

test("losing weight takes away 500 kcal but never goes below the BMR", () => {
  const active = calculateStats({ ...person, goal: "weight" });
  assert.equal(active.goalKcal, active.tdee - 500);
  const sedentary = calculateStats({ ...person, pal: 1.2, goal: "weight" });
  assert.equal(sedentary.goalKcal, sedentary.bmr);
});

test("no reduction for people who are underweight", () => {
  const stats = calculateStats({ ...person, weight: 55, goal: "weight" });
  assert.equal(stats.isUnderweight, true);
  assert.equal(stats.goalKcal, stats.tdee);
});
