import { createSheetStorage } from "../CostTool/sheetStorage";
import { cleanQuote } from "./quoteModel";

export const quoteStorage = createSheetStorage("TheFoodItQuotes", cleanQuote);
