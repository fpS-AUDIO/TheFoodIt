import allergenNames from "../../i18n/allergens";
import common, { formatNumber } from "../../i18n";
import { createPdf, fileSlug } from "../../utils/pdfDocument";
import { formatCost, getMarginLabel } from "./formatCost";

function getTotals(result, text) {
  const lines = [
    [text.totalCost, formatCost(result.totalCost)],
    [text.portionCost, formatCost(result.portionCost)],
  ];
  if (result.price !== null) lines.push([text.price, `${formatNumber(result.price)} €`]);
  if (result.vat > 0 && result.netPrice !== null)
    lines.push([
      `${text.netPrice} (${formatNumber(result.vat, 0, 2)}%)`,
      `${formatNumber(result.netPrice)} €`,
    ]);
  if (result.margin !== null)
    lines.push([
      getMarginLabel(result, text),
      `${formatNumber(Math.abs(result.margin))} €`,
    ]);
  return lines;
}

// The PDF of the food cost and of the beverage cost: only the table changes.
// isStaffCopy = the copy for who prepares it, without prices
export async function createCostPdf({ t, sheet, result, isStaffCopy, columns, rows }) {
  const date = new Date(sheet.updatedAt || Date.now()).toLocaleDateString(common.locale);
  const pdf = await createPdf({
    kind: isStaffCopy ? t.pdf.kitchenTitle : t.pdf.title,
    title: sheet.name.trim() || t.noName,
    info: `${t.pdf.portions(formatNumber(result.portions, 0, 2))}  |  ${t.pdf.date} ${date}`,
  });

  pdf.table(columns, rows);

  if (!isStaffCopy)
    pdf.totals(
      getTotals(result, t.results),
      result.foodCost !== null && [
        t.results.foodCost,
        `${formatNumber(result.foodCost, 1)}%`,
      ]
    );

  pdf.title(t.pdf.allergens);
  pdf.text(
    sheet.allergens.length
      ? sheet.allergens.map((code) => allergenNames[code]).join(", ")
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
    fileName: t.pdf.fileName(fileSlug(sheet.name), isStaffCopy),
  });
}
