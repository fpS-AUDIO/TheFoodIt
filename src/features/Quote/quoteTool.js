import t from "../../i18n/quote";
import { formatNumber } from "../../i18n";
import { createBackup } from "../FoodCost/foodCostModel";
import {
  QUOTE_BACKUP_TYPE,
  calculateQuote,
  cleanQuote,
  isQuoteEmpty,
  readQuotesBackup,
} from "./quoteModel";
import { quoteStorage } from "./quoteStorage";

// What the shared archive (CostTool) needs to know about the quotes
export default {
  t,
  model: {
    clean: cleanQuote,
    calculate: calculateQuote,
    isEmpty: isQuoteEmpty,
    createBackup: (quotes) => createBackup(quotes, QUOTE_BACKUP_TYPE),
    readBackup: readQuotesBackup,
  },
  storage: quoteStorage,
  readAtStart: quoteStorage.read,
  describeSheet(quote) {
    const { total, guests } = calculateQuote(quote);
    return total === null
      ? t.archive.toComplete
      : t.archive.summary(guests.total, formatNumber(total));
  },
};
