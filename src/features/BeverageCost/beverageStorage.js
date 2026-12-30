import { createSheetStorage } from "../CostTool/sheetStorage";
import { cleanDrink } from "./beverageModel";

export const beverageStorage = createSheetStorage("TheFoodItBeverageCostSheets", cleanDrink);
