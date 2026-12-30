import t from "../../i18n/beverageCost";
import { formatNumber } from "../../i18n";
import { unitName } from "../../i18n/units";
import { createCostPdf } from "../CostTool/costPdf";
import { formatCost } from "../CostTool/formatCost";
import { formatPour } from "./formatPour";

const names = t.pdf.columns;
const barColumns = [
  { key: "name", title: names.name, width: 94 },
  { key: "recipe", title: names.recipe, width: 40 },
  { key: "portion", title: names.portion, width: 40 },
];
const fullColumns = [
  { key: "name", title: names.name, width: 48 },
  { key: "recipe", title: names.recipe, width: 22 },
  { key: "portion", title: names.portion, width: 22 },
  { key: "waste", title: names.waste, width: 14 },
  { key: "pack", title: names.pack, width: 36 },
  { key: "drinks", title: names.drinks, width: 14 },
  { key: "cost", title: names.cost, width: 18 },
];

export function createBeveragePdf(sheet, result, isBar) {
  const rows = sheet.ingredients.flatMap((item, index) => {
    const row = result.rows[index];
    if (row.status !== "ok") return [];
    const size = `${formatNumber(Number(item.packSize), 0, 2)} ${unitName(item.packUnit)}`;
    return {
      name: item.name.trim() || t.ingredients.row(index + 1),
      recipe: formatPour(row.net, row.baseUnit),
      portion: formatPour(row.net / result.portions, row.baseUnit),
      waste: row.waste > 0 ? `${formatNumber(row.waste, 0, 1)}%` : "-",
      pack: `${formatNumber(Number(item.packPrice))} € / ${size}`,
      drinks: formatNumber(row.drinks, 0),
      cost: formatCost(row.cost),
    };
  });
  return createCostPdf({
    t,
    sheet,
    result,
    isStaffCopy: isBar,
    columns: isBar ? barColumns : fullColumns,
    rows,
  });
}
