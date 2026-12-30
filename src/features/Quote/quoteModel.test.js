import test from "node:test";
import assert from "node:assert/strict";
import { createDrink, createItem } from "../BeverageCost/beverageModel.js";
import { createBackup, createIngredient, createSheet } from "../FoodCost/foodCostModel.js";
import {
  QUOTE_BACKUP_TYPE,
  calculateQuote,
  cleanQuote,
  compareGuests,
  createExtra,
  createMenuItem,
  createNextQuote,
  createQuote,
  getClientOffer,
  getShoppingList,
  isQuoteEmpty,
  readQuotesBackup,
} from "./quoteModel.js";

const near = (value, expected) =>
  assert.ok(Math.abs(value - expected) < 1e-9, `${value} is not ${expected}`);
const quote = (values = {}) =>
  createQuote({
    adults: "50",
    price: "44",
    vat: "10",
    menu: [createMenuItem({ name: "Menu", cost: "12" })],
    extras: [createExtra({ name: "Camerieri", quantity: "20", cost: "15" })],
    ...values,
  });

test("cost, margin and prices of an event", () => {
  const result = calculateQuote(quote());
  assert.equal(result.cost, 50 * 12 + 300);
  assert.equal(result.total, 2200);
  near(result.net, 2000);
  near(result.margin, 1100);
  near(result.marginShare, 55);
  near(result.minimumPrice, (900 / 50) * 1.1);
  near(result.suggestedPrice, (900 / 0.7 / 50) * 1.1);
  // with the suggested price the margin is the one asked for
  const again = calculateQuote(quote({ price: String(result.suggestedPrice) }));
  near(again.marginShare, 30);
});

test("children, staff and free guests", () => {
  const { guests, cost, total, childPrice } = calculateQuote(
    quote({ children: "10", childShare: "50", staff: "3", free: "2", extras: [] })
  );
  assert.equal(guests.total, 60);
  assert.equal(guests.portions, 58);
  assert.equal(guests.paying, 53);
  assert.equal(cost, 58 * 12);
  assert.equal(childPrice, 22);
  assert.equal(total, 53 * 44);
  // more free guests than guests: nobody pays, nothing breaks
  const free = calculateQuote(quote({ adults: "5", free: "9" }));
  assert.deepEqual([free.total, free.minimumPrice, free.margin], [null, null, null]);
});

test("extras: included, sold apart, per guest and with another VAT", () => {
  const result = calculateQuote(
    quote({
      menu: [],
      extras: [
        createExtra({ name: "Torta", perGuest: true, cost: "3", price: "5.5" }),
        createExtra({ name: "Musica", cost: "200", price: "366", vat: "22" }),
        createExtra({ name: "Sala", price: "110" }),
      ],
    })
  );
  assert.equal(result.extrasCost, 350);
  near(result.extrasTotal, 275 + 366 + 110);
  near(result.net, 2000 + 250 + 300 + 100);
  assert.equal(result.incomplete, 0);
});

test("with fewer guests the fixed costs weigh more", () => {
  const rows = compareGuests(quote());
  assert.deepEqual(rows.map(({ adults }) => adults), [25, 38, 45, 50, 55, 63]);
  assert.equal(rows.find(({ isNow }) => isNow).adults, 50);
  assert.ok(rows[0].minimumPrice > rows[3].minimumPrice);
  assert.ok(rows[0].marginShare < rows[3].marginShare);
  assert.deepEqual(compareGuests(quote({ adults: "" })), []);
});

const library = {
  food: [
    createSheet({
      id: "carb", name: "Carbonara", portions: "4",
      ingredients: [
        createIngredient({ name: "Spaghetti", quantity: "400", price: "2" }),
        createIngredient({ name: "Carciofi", quantity: "400", price: "5", waste: "50" }),
      ],
    }),
    createSheet({
      id: "aglio", name: "Aglio e olio", portions: "1",
      ingredients: [createIngredient({ name: "spaghetti ", quantity: "0.1", unit: "kg", price: "2" })],
    }),
  ],
  drink: [
    createDrink({ id: "gin", ingredients: [createItem({ name: "Gin", quantity: "4", packPrice: "14" })] }),
  ],
};

test("the cost follows the sheet, and stays when the sheet is deleted", () => {
  const menu = [
    createMenuItem({ source: "food", sheetId: "carb", name: "Carbonara", cost: "9" }),
    createMenuItem({ source: "drink", sheetId: "gin", name: "Gin", quantity: "2" }),
    createMenuItem({ source: "food", sheetId: "deleted", name: "Vecchio piatto", cost: "3" }),
    createMenuItem({ name: "Senza costo" }),
  ];
  const result = calculateQuote(quote({ menu, extras: [] }), library);
  near(result.menuCost, (0.8 + 4) / 4 + 0.8 * 2 + 3);
  assert.deepEqual(result.menu.map(({ status }) => status), ["ok", "ok", "ok", "incomplete"]);
  assert.equal(result.incomplete, 1);
});

test("shopping list: waste included, the same ingredient once", () => {
  const menu = ["carb", "aglio"].map((sheetId) => createMenuItem({ source: "food", sheetId, name: sheetId }));
  menu.push(createMenuItem({ source: "drink", sheetId: "gin", name: "Gin" }));
  const list = getShoppingList(quote({ adults: "10", menu }), library);
  const amounts = Object.fromEntries(list.map(({ name, amount }) => [name, Math.round(amount)]));
  assert.deepEqual(amounts, { Spaghetti: 2000, Carciofi: 2000, Gin: 400 });
});

test("the customer never sees costs or margin, and the lines make the total", () => {
  const secret = quote({
    price: "44.5",
    children: "7",
    childShare: "33",
    free: "2",
    menu: [
      createMenuItem({ name: "Carbonara", course: "first", cost: "12.77" }),
      createMenuItem({ name: "Crostini", course: "starter", cost: "3.33" }),
    ],
    extras: [
      createExtra({ name: "Camerieri", quantity: "20", cost: "15.55", isShown: false }),
      createExtra({ name: "Allestimento", cost: "99.99" }),
      createExtra({ name: "Torta", perGuest: true, cost: "2.22", price: "4" }),
    ],
  });
  const result = calculateQuote(secret);
  const offer = getClientOffer(secret, result);
  assert.deepEqual(offer.menu.map(({ course }) => course), ["starter", "first"]);
  assert.deepEqual(offer.included, ["Allestimento"]);
  near(offer.lines.reduce((sum, { total }) => sum + total, 0), offer.total);
  const seen = JSON.stringify(offer);
  for (const hidden of ["12.77", "3.33", "15.55", "99.99", "2.22", "Camerieri", "cost", "margin"])
    assert.ok(!seen.includes(hidden), hidden);
});

test("empty, wrong and saved data", () => {
  assert.equal(isQuoteEmpty(createQuote()), true);
  assert.equal(isQuoteEmpty(createNextQuote(quote({ business: "Da Mario" }))), true);
  assert.equal(createNextQuote(quote({ client: "Rossi" })).client, "");
  const empty = calculateQuote(createQuote());
  assert.deepEqual([empty.total, empty.cost, empty.minimumPrice, empty.count], [null, 0, null, 0]);
  assert.equal(calculateQuote(quote({ vat: "" })).vat, null);
  assert.equal(calculateQuote(quote({ vat: "0" })).vat, 0);
  assert.equal(cleanQuote({}), null);
  const cleaned = cleanQuote({ menu: [{ course: "x", cost: "abc" }], date: "domani", adults: "50" });
  assert.deepEqual([cleaned.menu[0].course, cleaned.menu[0].cost, cleaned.date, cleaned.adults], ["other", "", "", "50"]);
  assert.equal(readQuotesBackup(createBackup([quote()], QUOTE_BACKUP_TYPE)).length, 1);
  assert.equal(readQuotesBackup(createBackup([])), null);
  assert.equal(readQuotesBackup("ciao"), null);
});
