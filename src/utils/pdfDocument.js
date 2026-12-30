import jsPDF from "jspdf";

// The A4 sheets of the site: logo and title on top, tables that go on in the
// next page, footer with the page number. Sizes are in millimetres.
const PAGE = { width: 210, height: 297, margin: 18, bottom: 22 };
const WIDTH = PAGE.width - PAGE.margin * 2;
const RIGHT = PAGE.margin + WIDTH;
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

export function fileSlug(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
}

// hasLogo: false for what goes to the customers of the user, who must not think
// that the offer comes from TheFoodIt
export async function createPdf({ kind, title, info, hasLogo = true }) {
  const doc = new jsPDF({ compress: true });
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
  // starts a new page when the next block doesn't fit; true = new page
  const ensureSpace = (height) => {
    if (y + height <= PAGE.height - PAGE.bottom) return false;
    doc.addPage();
    y = PAGE.margin;
    return true;
  };

  // ----- head -----
  try {
    const logo = hasLogo && (await loadLogo());
    if (logo) doc.addImage(logo.data, "JPEG", RIGHT - 34, y - 6, 34, 34 * logo.ratio);
  } catch {
    // without the logo the sheet is still useful
  }
  font(10, "normal", GREY);
  doc.text(kind, PAGE.margin, y);
  y += 9;
  font(20, "bold", BASIL);
  doc.splitTextToSize(clean(title), WIDTH - 42).forEach((part) => {
    doc.text(part, PAGE.margin, y);
    y += 8;
  });
  font(10, "normal", GREY);
  doc.text(info, PAGE.margin, y);
  y += 6;

  return {
    // columns: [{ key, title, width }], 174 mm in all. The first one is the
    // text on the left, "checkbox: true" draws an empty box to tick by hand.
    table(columns, rows, { size = 9 } = {}) {
      const first = columns.findIndex(({ checkbox }) => !checkbox);
      const step = size * 0.45;
      const drawCells = (getText) => {
        let x = PAGE.margin;
        columns.forEach((column, index) => {
          if (column.checkbox) {
            // drawn with the rows
          } else if (index === first) doc.text(getText(column), x + 1.5, y);
          else doc.text(getText(column), x + column.width - 1.5, y, { align: "right" });
          x += column.width;
        });
      };
      const drawHead = () => {
        doc.setFillColor(BASIL);
        doc.rect(PAGE.margin, y, WIDTH, 7.5, "F");
        y += 5;
        font(9, "bold", "#ffffff");
        drawCells((column) => column.title);
        y += 2.5;
      };

      ensureSpace(20);
      drawHead();
      rows.forEach((row) => {
        font(size);
        const [name, ...others] = doc.splitTextToSize(
          clean(row[columns[first].key]),
          columns[first].width - 3
        );
        const height = 3.2 + (others.length + 1) * step;
        if (ensureSpace(height)) {
          drawHead();
          font(size);
        }
        y += step + 1;
        doc.setDrawColor(GREY);
        doc.setLineWidth(0.3);
        if (columns[0].checkbox) doc.rect(PAGE.margin + 1.5, y - 3.6, 4, 4);
        drawCells((column) => (column === columns[first] ? name : row[column.key]));
        others.forEach((part) => {
          y += step;
          doc.text(part, PAGE.margin + (columns[0].checkbox ? columns[0].width : 0) + 1.5, y);
        });
        y += 2.2;
        doc.setDrawColor(LINE);
        doc.setLineWidth(0.2);
        doc.line(PAGE.margin, y, RIGHT, y);
      });
      y += 6;
    },

    // [[label, value], ...] and, if there is one, the value on the yellow band
    totals(lines, band) {
      ensureSpace(lines.length * 6 + (band ? 22 : 4));
      lines.forEach(([label, value]) => {
        font(10);
        doc.text(label, PAGE.margin + 1.5, y);
        font(10, "bold");
        doc.text(value, RIGHT - 1.5, y, { align: "right" });
        y += 6;
      });
      if (band) {
        doc.setFillColor(YOLK);
        doc.rect(PAGE.margin, y - 1, WIDTH, 13, "F");
        font(12, "bold");
        doc.text(band[0], PAGE.margin + 4, y + 7.2);
        font(18, "bold");
        doc.text(band[1], RIGHT - 4, y + 7.8, { align: "right" });
        y += 13;
      }
      y += 8;
    },

    title(value) {
      ensureSpace(16);
      font(12, "bold", BASIL);
      doc.text(value, PAGE.margin, y);
      y += 6;
    },

    text(value, { small = false } = {}) {
      const style = small ? [8.5, "normal", GREY] : [10];
      font(...style);
      doc.splitTextToSize(clean(value), WIDTH).forEach((part) => {
        if (ensureSpace(5)) font(...style);
        doc.text(part, PAGE.margin, y);
        y += 5;
      });
    },

    space(height) {
      y += height;
    },

    // writes the foot of every page and downloads the file
    save({ footer, pageText, fileName }) {
      const total = doc.getNumberOfPages();
      for (let page = 1; page <= total; page += 1) {
        doc.setPage(page);
        font(8.5, "normal", GREY);
        doc.text(footer, PAGE.margin, PAGE.height - 11);
        doc.text(pageText(page, total), RIGHT, PAGE.height - 11, { align: "right" });
      }
      doc.save(fileName);
      return { hasUnknownCharacters };
    },
  };
}
