import { formatNumber } from "./index";
import { pick } from "./language";

// The codes on the left are used by the calculations and in the saved data:
// never translate them, only the names on the right.
const names = pick({
  it: {
    piece: "pz",
    KG: "kg",
    tsp: "cucchiaini",
    tbsp: "cucchiai",
    toTaste: "q.b.",
  },
});

export function unitName(unit) {
  return names[unit] ?? unit;
}

// Amount written for a cook: from 1000 g or ml it becomes kg or l
export function formatDose(value, unit) {
  if (value >= 1000 && (unit === "g" || unit === "ml"))
    return `${formatNumber(value / 1000, 0, 2)} ${unit === "g" ? "kg" : "l"}`;
  return `${formatNumber(value, 0, 2)} ${unitName(unit)}`;
}
