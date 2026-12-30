import t from "../../i18n/beverageCost";
import { createBackup } from "../FoodCost/foodCostModel";
import DrinkIngredients from "./DrinkIngredients";
import {
  BEVERAGE_BACKUP_TYPE,
  calculateDrink,
  cleanDrink,
  createDrink,
  isDrinkEmpty,
  readDrinksBackup,
} from "./beverageModel";
import { beverageStorage } from "./beverageStorage";

// What CostPage needs to become the beverage cost page
export default {
  t,
  model: {
    create: createDrink,
    clean: cleanDrink,
    calculate: calculateDrink,
    isEmpty: isDrinkEmpty,
    createBackup: (sheets) => createBackup(sheets, BEVERAGE_BACKUP_TYPE),
    readBackup: readDrinksBackup,
  },
  storage: beverageStorage,
  readAtStart: beverageStorage.read,
  targetSetting: "beverageTarget",
  examples: t.examples,
  IngredientsEditor: DrinkIngredients,
  // the PDF library is heavy: it is downloaded only when needed
  loadPdf: async () => (await import("./beveragePdf")).createBeveragePdf,
};
