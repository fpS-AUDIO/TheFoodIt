import t from "../../i18n/foodCost";
import IngredientsEditor from "./IngredientsEditor";
import {
  addIngredient,
  calculateSheet,
  cleanSheet,
  createBackup,
  createSheet,
  isSheetEmpty,
  readBackup,
} from "./foodCostModel";
import { foodCostStorage, moveOldCalculation } from "./foodCostStorage";

// What CostPage needs to become the food cost page
export default {
  t,
  model: {
    create: createSheet,
    clean: (data) => cleanSheet(data),
    calculate: calculateSheet,
    isEmpty: isSheetEmpty,
    addIngredient,
    createBackup: (sheets) => createBackup(sheets),
    readBackup,
  },
  storage: foodCostStorage,
  readAtStart() {
    moveOldCalculation();
    return foodCostStorage.read();
  },
  targetSetting: "target",
  examples: [{ label: t.results.example, sheet: t.example }],
  IngredientsEditor,
  // the PDF library is heavy: it is downloaded only when needed
  loadPdf: async () => (await import("./foodCostPdf")).createFoodCostPdf,
};
