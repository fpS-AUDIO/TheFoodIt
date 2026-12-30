import t from "../../i18n/recipeScaler";
import { formatNumber } from "../../i18n";
import { unitName } from "../../i18n/units";
import { createPdf, fileSlug } from "../../utils/pdfDocument";
import { formatFactor, formatScaled } from "./formatScaled";

export async function createScalerPdf(recipe, result) {
  const { columns } = t.pdf;
  const pdf = await createPdf({
    kind: t.pdf.kind,
    title: recipe.name.trim() || t.noName,
    info: t.pdf.info(
      result.portions && t.result.portions(formatNumber(result.portions, 0, 1)),
      formatFactor(result.factor)
    ),
  });

  const rows = recipe.ingredients.flatMap((item, index) => {
    const row = result.rows[index];
    const name = item.name.trim() || t.ingredients.row(index + 1);
    if (row.status === "toTaste")
      return { name, original: "", scaled: unitName("toTaste") };
    if (row.status !== "ok") return [];
    return {
      name,
      original: formatScaled(row.original, row.base),
      scaled: formatScaled(row.scaled, row.base),
    };
  });
  pdf.table(
    [
      { key: "box", title: "", width: 9, checkbox: true },
      { key: "name", title: columns.name, width: 93 },
      { key: "original", title: columns.original, width: 34 },
      { key: "scaled", title: columns.scaled, width: 38 },
    ],
    rows,
    { size: 12 }
  );

  if (result.weight !== null)
    pdf.totals([[t.result.weight, formatScaled(result.weight, "g")]]);
  pdf.title(t.pdf.notes);
  pdf.text(result.isBigChange ? t.result.bigChange : t.pdf.noteWarning);
  if (recipe.sheet?.method) {
    pdf.space(3);
    pdf.text(recipe.sheet.method);
  }

  return pdf.save({
    footer: t.pdf.footer,
    pageText: t.pdf.page,
    fileName: t.pdf.fileName(fileSlug(recipe.name)),
  });
}
