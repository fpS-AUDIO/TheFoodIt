import t from "../../i18n/foodCost";
import { formatNumber } from "../../i18n";
import { formatDose, unitName } from "../../i18n/units";
import { createCostPdf } from "../CostTool/costPdf";
import { formatCost } from "../CostTool/formatCost";
import { priceUnit } from "./foodCostModel";

const names = t.pdf.columns;
const kitchenColumns = [
  { key: "name", title: names.name, width: 84 },
  { key: "recipe", title: names.recipe, width: 30 },
  { key: "portion", title: names.portion, width: 30 },
  { key: "gross", title: names.gross, width: 30 },
];
const fullColumns = [
  { key: "name", title: names.name, width: 45 },
  { key: "recipe", title: names.recipe, width: 22 },
  { key: "portion", title: names.portion, width: 22 },
  { key: "waste", title: names.waste, width: 14 },
  { key: "gross", title: names.gross, width: 24 },
  { key: "price", title: names.price, width: 27 },
  { key: "cost", title: names.cost, width: 20 },
];

export function createFoodCostPdf(sheet, result, isKitchen) {
  const rows = sheet.ingredients.flatMap((item, index) => {
    const row = result.rows[index];
    if (row.status !== "ok") return [];
    return {
      name: item.name.trim() || t.ingredients.row(index + 1),
      recipe: formatDose(row.net, row.baseUnit),
      portion: formatDose(row.net / result.portions, row.baseUnit),
      waste: row.waste > 0 ? `${formatNumber(row.waste, 0, 1)}%` : "-",
      gross: formatDose(row.gross, row.baseUnit),
      price: `${formatNumber(Number(item.price), 2, 4)} €/${unitName(priceUnit(item.unit)).toLowerCase()}`,
      cost: formatCost(row.cost),
    };
  });
  return createCostPdf({
    t,
    sheet,
    result,
    isStaffCopy: isKitchen,
    columns: isKitchen ? kitchenColumns : fullColumns,
    rows,
  });
}
