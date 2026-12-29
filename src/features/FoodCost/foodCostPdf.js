import jsPDF from "jspdf";
import t from "../../i18n/foodCost";
import common, { formatNumber } from "../../i18n";
import { formatDose, unitName } from "../../i18n/units";
import { priceUnit } from "./foodCostModel";
import { formatCost, getMarginLabel } from "./formatCost";

// A4 in millimetres
const PAGE = { width: 210, height: 297, margin: 18, bottom: 22 };
const WIDTH = PAGE.width - PAGE.margin * 2;
const INK = "#1c221b";
const GREY = "#4a5548";
const LINE = "#cfd6cd";
const BASIL = "#173d14";
const YOLK = "#ffc93c";

// The standard PDF fonts only have the western European characters
const UNKNOWN = /[^\n\x20-\x7e\xa0-\xff€‘’“”–—…•]/g;

// The logo is made smaller on a white background: the file weighs KB, not MB
async function loadLogo() {
  const image = new Image();
  image.src = `${import.meta.env.BASE_URL}TheFoodIt-logo.png`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = (480 * image.naturalHeight) / image.naturalWidth;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return { data: canvas.toDataURL("image/jpeg", 0.9), ratio: canvas.height / canvas.width };
}

function fileSlug(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
}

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

export async function createFoodCostPdf(sheet, result, kitchen) {
  const doc = new jsPDF({ compress: true });
  const r = t.results;
  let y = PAGE.margin;
  let hasUnknownCharacters = false;

  const clean = (value) => {
    const cleaned = value.replace(UNKNOWN, "?");
    if (cleaned !== value) hasUnknownCharacters = true;
    return cleaned;
  };
  const font = (size, style = "normal", color = INK) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color);
  };
  const line = (color = LINE, thickness = 0.2) => {
    doc.setDrawColor(color);
    doc.setLineWidth(thickness);
    doc.line(PAGE.margin, y, PAGE.margin + WIDTH, y);
  };
  // starts a new page when the next block doesn't fit; true = new page
  const ensureSpace = (height) => {
    if (y + height <= PAGE.height - PAGE.bottom) return false;
    doc.addPage();
    y = PAGE.margin;
    return true;
  };
  const right = PAGE.margin + WIDTH;

  // ----- head -----
  try {
    const logo = await loadLogo();
    doc.addImage(logo.data, "JPEG", right - 34, y - 6, 34, 34 * logo.ratio);
  } catch {
    // without the logo the sheet is still useful
  }
  font(10, "normal", GREY);
  doc.text(kitchen ? t.pdf.kitchenTitle : t.pdf.title, PAGE.margin, y);
  y += 9;
  font(20, "bold", BASIL);
  doc.splitTextToSize(clean(sheet.name.trim() || t.noName), WIDTH - 42).forEach((part) => {
    doc.text(part, PAGE.margin, y);
    y += 8;
  });
  font(10, "normal", GREY);
  const date = new Date(sheet.updatedAt || Date.now()).toLocaleDateString(common.locale);
  doc.text(
    `${t.pdf.portions(formatNumber(result.portions, 0, 2))}  |  ${t.pdf.date} ${date}`,
    PAGE.margin,
    y
  );
  y += 6;

  // ----- ingredients -----
  const columns = getColumns(kitchen);
  const drawCells = (cells) => {
    let x = PAGE.margin;
    columns.forEach(({ width }, index) => {
      if (index === 0) doc.text(cells[index], x + 1.5, y);
      else doc.text(cells[index], x + width - 1.5, y, { align: "right" });
      x += width;
    });
  };
  const drawTableHead = () => {
    doc.setFillColor(BASIL);
    doc.rect(PAGE.margin, y, WIDTH, 7.5, "F");
    y += 5;
    font(9, "bold", "#ffffff");
    drawCells(columns.map(({ title }) => title));
    y += 2.5;
  };

  ensureSpace(20);
  drawTableHead();
  getRows(sheet, result).forEach((row) => {
    font(9);
    const nameLines = doc.splitTextToSize(clean(row.name), columns[0].width - 3);
    const height = 3.2 + nameLines.length * 4;
    if (ensureSpace(height)) {
      drawTableHead();
      font(9);
    }
    y += 5;
    drawCells(columns.map(({ key }, index) => (index === 0 ? nameLines[0] : row[key])));
    nameLines.slice(1).forEach((part) => {
      y += 4;
      doc.text(part, PAGE.margin + 1.5, y);
    });
    y += 2.2;
    line();
  });
  y += 6;

  // ----- costs -----
  if (!kitchen) {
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
      lines.push([
        getMarginLabel(result),
        `${formatNumber(Math.abs(result.margin))} €`,
      ]);

    ensureSpace(lines.length * 6 + 22);
    lines.forEach(([label, value]) => {
      font(10);
      doc.text(label, PAGE.margin + 1.5, y);
      font(10, "bold");
      doc.text(value, right - 1.5, y, { align: "right" });
      y += 6;
    });

    if (result.foodCost !== null) {
      doc.setFillColor(YOLK);
      doc.rect(PAGE.margin, y - 1, WIDTH, 13, "F");
      font(12, "bold");
      doc.text(r.foodCost, PAGE.margin + 4, y + 7.2);
      font(18, "bold");
      doc.text(`${formatNumber(result.foodCost, 1)}%`, right - 4, y + 7.8, { align: "right" });
      y += 13;
    }
    y += 8;
  }

  // ----- allergens and method -----
  const drawTitle = (title) => {
    ensureSpace(16);
    font(12, "bold", BASIL);
    doc.text(title, PAGE.margin, y);
    y += 6;
  };
  const drawText = (value, size = 10, color = INK) => {
    font(size, "normal", color);
    doc.splitTextToSize(clean(value), WIDTH).forEach((part) => {
      if (ensureSpace(5)) font(size, "normal", color);
      doc.text(part, PAGE.margin, y);
      y += 5;
    });
  };

  drawTitle(t.pdf.allergens);
  drawText(
    sheet.allergens.length
      ? sheet.allergens.map((code) => t.allergens[code]).join(", ")
      : t.pdf.noAllergens
  );
  drawText(t.pdf.allergensNote, 8.5, GREY);
  y += 5;

  if (sheet.method.trim()) {
    drawTitle(t.details.method);
    drawText(sheet.method.trim());
  }

  // ----- foot of every page -----
  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page += 1) {
    doc.setPage(page);
    font(8.5, "normal", GREY);
    doc.text(t.pdf.footer, PAGE.margin, PAGE.height - 11);
    doc.text(t.pdf.page(page, total), right, PAGE.height - 11, { align: "right" });
  }

  doc.save(t.pdf.fileName(fileSlug(sheet.name), kitchen));
  return { hasUnknownCharacters };
}
