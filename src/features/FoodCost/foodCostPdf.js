import t from "../../i18n/foodCost";
import common, { formatNumber } from "../../i18n";
import { formatDose, unitName } from "../../i18n/units";
import { createPdf, fileSlug } from "../../utils/pdfDocument";
import { priceUnit } from "./foodCostModel";
import { formatCost, getMarginLabel } from "./formatCost";

// kitchen = the copy for the cooks, without prices
function getColumns(kitchen) {
  const c = t.pdf.columns;
  return kitchen
    ? [
        { key: "name", title: c.name, width: 84 },
        { key: "recipe", title: c.recipe, width: 30 },
        { key: "portion", title: c.portion, width: 30 },
        { key: "gross", title: c.gross, width: 30 },
      ]
    : [
        { key: "name", title: c.name, width: 45 },
        { key: "recipe", title: c.recipe, width: 22 },
        { key: "portion", title: c.portion, width: 22 },
        { key: "waste", title: c.waste, width: 14 },
        { key: "gross", title: c.gross, width: 24 },
        { key: "price", title: c.price, width: 27 },
        { key: "cost", title: c.cost, width: 20 },
      ];
}

function getRows(sheet, result) {
  return sheet.ingredients.flatMap((item, index) => {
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
}

function getTotals(result) {
  const r = t.results;
  const lines = [
    [r.totalCost, formatCost(result.totalCost)],
    [r.portionCost, formatCost(result.portionCost)],
  ];
  if (result.price !== null) lines.push([r.price, `${formatNumber(result.price)} €`]);
  if (result.vat > 0 && result.netPrice !== null)
    lines.push([
      `${r.netPrice} (${formatNumber(result.vat, 0, 2)}%)`,
      `${formatNumber(result.netPrice)} €`,
    ]);
  if (result.margin !== null)
    lines.push([getMarginLabel(result), `${formatNumber(Math.abs(result.margin))} €`]);
  return lines;
}

export async function createFoodCostPdf(sheet, result, kitchen) {
  const date = new Date(sheet.updatedAt || Date.now()).toLocaleDateString(common.locale);
  const pdf = await createPdf({
    kind: kitchen ? t.pdf.kitchenTitle : t.pdf.title,
    title: sheet.name.trim() || t.noName,
    info: `${t.pdf.portions(formatNumber(result.portions, 0, 2))}  |  ${t.pdf.date} ${date}`,
  });

  pdf.table(getColumns(kitchen), getRows(sheet, result));

  if (!kitchen)
    pdf.totals(
      getTotals(result),
      result.foodCost !== null && [t.results.foodCost, `${formatNumber(result.foodCost, 1)}%`]
    );

  pdf.title(t.pdf.allergens);
  pdf.text(
    sheet.allergens.length
      ? sheet.allergens.map((code) => t.allergens[code]).join(", ")
      : t.pdf.noAllergens
  );
  pdf.text(t.pdf.allergensNote, { small: true });
  pdf.space(5);

  if (sheet.method.trim()) {
    pdf.title(t.details.method);
    pdf.text(sheet.method.trim());
  }

  return pdf.save({
    footer: t.pdf.footer,
    pageText: t.pdf.page,
    fileName: t.pdf.fileName(fileSlug(sheet.name), kitchen),
  });
}
