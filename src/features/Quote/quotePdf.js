import t from "../../i18n/quote";
import common, { formatNumber } from "../../i18n";
import { createPdf, fileSlug } from "../../utils/pdfDocument";
import { formatPour } from "../BeverageCost/formatPour";
import { courses, getClientOffer, getShoppingList } from "./quoteModel";

const text = t.pdf;
const euro = (value) => `${formatNumber(value)} €`;

function formatDate(value) {
  // noon: the day is the same in every time zone
  return new Date(`${value}T12:00`).toLocaleDateString(common.locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getInfo(quote, guests) {
  return [
    quote.date && formatDate(quote.date),
    quote.time,
    quote.place.trim(),
    text.guests(guests.total),
  ]
    .filter(Boolean)
    .join("  |  ");
}

const getTitle = (quote) => quote.name.trim() || t.noName;

// A draft to talk about, never a contract: no signature line. Everything comes
// from getClientOffer, which has no costs in it
export async function createClientPdf(quote, result) {
  const offer = getClientOffer(quote, result);
  const pdf = await createPdf({
    hasLogo: false,
    kind: text.clientKind,
    title: getTitle(quote),
    info: getInfo(quote, result.guests),
  });
  pdf.space(4);
  pdf.text(text.draftNotice);
  pdf.space(4);

  [
    [text.from, quote.business, quote.businessContacts],
    [text.to, quote.client, quote.clientContacts],
  ].forEach(([title, name, contacts]) => {
    const lines = [name.trim(), contacts.trim()].filter(Boolean);
    if (!lines.length) return;
    pdf.title(title);
    pdf.text(lines.join("\n"));
    pdf.space(4);
  });

  if (offer.menu.length) {
    pdf.title(text.menu);
    offer.menu.forEach(({ course, names }) => {
      const list = names.join(", ");
      pdf.text(course === "other" ? list : `${t.menu.courses[course]}: ${list}`);
    });
    pdf.space(4);
  }
  if (offer.included.length) {
    pdf.title(text.included);
    pdf.text(offer.included.join(", "));
    pdf.space(4);
  }

  pdf.title(text.prices);
  const { columns } = text;
  pdf.table(
    [
      { key: "name", title: columns.name, width: 84 },
      { key: "quantity", title: columns.quantity, width: 26 },
      { key: "price", title: columns.price, width: 32 },
      { key: "total", title: columns.total, width: 32 },
    ],
    offer.lines.map(({ kind, name, quantity, price, total }) => ({
      name: name ?? text.lines[kind],
      quantity: formatNumber(quantity, 0, 2),
      price: euro(price),
      total: euro(total),
    })),
    { size: 10 }
  );
  pdf.totals([], [text.total, euro(offer.total)]);

  const deposit = Number(quote.deposit);
  pdf.title(text.conditions);
  pdf.text(
    [
      result.vat > 0 ? text.withVat : text.finalPrice,
      quote.payment.trim() && text.payment(quote.payment.trim()),
      quote.expires && text.expires(formatDate(quote.expires)),
      deposit > 0 &&
        deposit <= 100 &&
        text.deposit(formatNumber(deposit, 0, 2), formatNumber((offer.total * deposit) / 100)),
      Number(quote.minimum) > 0 && text.minimum(formatNumber(Number(quote.minimum), 0)),
      quote.confirmBy && text.confirmBy(formatDate(quote.confirmBy)),
      quote.terms.trim(),
      text.allergens,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return pdf.save({
    footer: text.clientFooter,
    pageText: text.page,
    fileName: text.fileName(fileSlug(quote.name), false),
  });
}

// For who cooks and serves: portions and what to buy, no prices and no customer
export async function createStaffPdf(quote, result, library) {
  const pdf = await createPdf({
    kind: text.staffKind,
    title: getTitle(quote),
    info: getInfo(quote, result.guests),
  });
  pdf.space(4);
  pdf.title(text.people);
  pdf.text(text.peopleText(result.guests));
  pdf.space(4);
  pdf.title(text.diets);
  pdf.text(quote.diets.trim() || text.noDiets);
  pdf.space(4);

  const dishes = quote.menu
    .map((item, index) => ({ item, row: result.menu[index] }))
    .filter(({ item, row }) => row.quantity > 0 && item.name.trim())
    .sort((a, b) => courses.indexOf(a.item.course) - courses.indexOf(b.item.course));
  if (dishes.length) {
    pdf.title(text.portions);
    const { portionsColumns: columns } = text;
    pdf.table(
      [
        { key: "name", title: columns.name, width: 104 },
        { key: "course", title: columns.course, width: 40 },
        { key: "portions", title: columns.portions, width: 30 },
      ],
      dishes.map(({ item, row }) => ({
        name: item.name.trim(),
        course: t.menu.courses[item.course],
        // half a portion more is better than one missing
        portions: formatNumber(Math.ceil(row.portions - 1e-9), 0),
      })),
      { size: 11 }
    );
  }

  const shopping = getShoppingList(quote, library);
  if (shopping.length) {
    pdf.space(4);
    pdf.title(text.shopping);
    const { shoppingColumns: columns } = text;
    pdf.table(
      [
        { key: "box", title: "", width: 9, checkbox: true },
        { key: "name", title: columns.name, width: 115 },
        { key: "amount", title: columns.amount, width: 50 },
      ],
      shopping.map(({ name, amount, unit }) => ({
        name,
        amount: formatPour(amount, unit),
      })),
      { size: 11 }
    );
    pdf.text(text.shoppingNote, { small: true });
  }

  return pdf.save({
    footer: text.staffFooter,
    pageText: text.page,
    fileName: text.fileName(fileSlug(quote.name), true),
  });
}
