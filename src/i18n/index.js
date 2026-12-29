import it from "./it";

// Languages available today. The next one (e.g. English) goes here.
const languages = { it };

const t = languages.it;

// Numbers written the way the reader expects them (12,50 in Italian)
export function formatNumber(value, decimals = 2) {
  return value.toLocaleString(t.locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default t;
