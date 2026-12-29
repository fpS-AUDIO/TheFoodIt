import { formatNumber } from "../../i18n";
import t from "../../i18n/foodCost";

// A pinch of pepper costs less than one cent, but not zero
export function formatCost(value) {
  if (value > 0 && value < 0.005) return `< ${formatNumber(0.01)} €`;
  return `${formatNumber(value)} €`;
}

// Without a VAT rate the price may still include it: the label says so
export function getMarginLabel({ margin, vat }) {
  if (margin < 0) return t.results.marginNegative;
  return vat > 0 ? t.results.margin : t.results.marginNoVat;
}
