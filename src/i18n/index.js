import it from "./it";
import { pick } from "./language";

// Texts of the shared parts and of the homepage. Every tool has its own file
// in this folder, so the homepage doesn't download texts it doesn't show.
const t = pick({ it });

// Numbers written the way the reader expects them (12,50 in Italian)
export function formatNumber(value, decimals = 2, maxDecimals = decimals) {
  return value.toLocaleString(t.locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: maxDecimals,
  });
}

export default t;
