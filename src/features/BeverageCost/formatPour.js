import { formatNumber } from "../../i18n";
import { formatDose } from "../../i18n/units";

// Behind the bar the doses are in cl: 40 ml is 4 cl
export function formatPour(value, unit) {
  if (unit === "ml" && value >= 10 && value < 1000)
    return `${formatNumber(value / 10, 0, 2)} cl`;
  return formatDose(value, unit);
}
