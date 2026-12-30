import { formatNumber } from "../../i18n";
import { unitName } from "../../i18n/units";
import { roundDose } from "./scalerModel";

// 2600 g becomes 2,6 kg; 312,63 g becomes 313 g
export function formatScaled(value, base) {
  const rounded = roundDose(value, base);
  if (rounded >= 1000 && (base === "g" || base === "ml"))
    return `${formatNumber(rounded / 1000, 0, 3)} ${base === "g" ? "kg" : "l"}`;
  return `${formatNumber(rounded, 0, 2)} ${unitName(base)}`;
}

export function formatFactor(factor) {
  return formatNumber(factor, 0, factor < 10 ? 2 : 1);
}
