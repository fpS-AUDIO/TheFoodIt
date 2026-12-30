// The rules of the quote for a group or an event: no interface here, only data
// and maths, so everything can be checked with "npm test" (quoteModel.test.js).
//
// Numbers typed by the user stay as text with the dot, like in the food cost.
// All the prices for the customer include the VAT, all the costs don't.
import { calculateDrink } from "../BeverageCost/beverageModel.js";
import {
  FULL_BACKUP_TYPE,
  calculateSheet,
  createId,
  numberText,
  text,
  toNumber,
} from "../FoodCost/foodCostModel.js";

// the order of the menu in the PDF
export const courses = [
  "aperitif", "starter", "first", "main", "side", "dessert", "drinks", "other",
];

export function createMenuItem(values = {}) {
  return {
    id: createId(),
    course: "other",
    name: "",
    // "food" and "drink" follow their sheet, "" is written by hand
    source: "",
    sheetId: "",
    cost: "",
    quantity: "1", // portions for every guest
    ...values,
  };
}

// price empty = included in the price of the menu
export function createExtra(values = {}) {
  return {
    id: createId(), name: "", perGuest: false, quantity: "1", cost: "", price: "", vat: "",
    // only for what is included in the price: false = the customer doesn't see it
    isShown: true,
    ...values,
  };
}

export function createQuote(values = {}) {
  return {
    id: createId(),
    updatedAt: 0,
    name: "",
    business: "",
    businessContacts: "",
    client: "",
    clientContacts: "",
    date: "",
    time: "",
    place: "",
    expires: "",
    adults: "",
    children: "",
    childShare: "50",
    staff: "",
    free: "",
    diets: "",
    menu: [createMenuItem()],
    extras: [createExtra()],
    price: "",
    vat: "",
    target: "30",
    deposit: "",
    minimum: "",
    confirmBy: "",
    payment: "",
    terms: "",
    ...values,
  };
}

// The next quote starts with what doesn't change from one event to another
export function createNextQuote(last) {
  return createQuote({
    business: last?.business ?? "",
    businessContacts: last?.businessContacts ?? "",
    payment: last?.payment ?? "",
    terms: last?.terms ?? "",
    vat: last?.vat ?? "",
    childShare: last?.childShare ?? "50",
    target: last?.target ?? "30",
    deposit: last?.deposit ?? "",
  });
}

const isItemBlank = (item) => !item.name.trim() && !item.cost && !item.sheetId;
const isExtraBlank = (item) => !item.name.trim() && !item.cost && !item.price;

export function isQuoteEmpty(quote) {
  const written = ["name", "client", "clientContacts", "date", "place", "adults", "children", "price", "diets"];
  return (
    written.every((field) => !quote[field].trim()) &&
    quote.menu.every(isItemBlank) &&
    quote.extras.every(isExtraBlank)
  );
}

// ----- CALCULATION -----

const whole = (value) => Math.max(0, Math.floor(toNumber(value) ?? 0));
const positive = (value) => Math.max(0, toNumber(value) ?? 0);

export function countGuests(quote, adults = whole(quote.adults)) {
  const children = whole(quote.children);
  const staff = whole(quote.staff);
  const free = Math.min(whole(quote.free), adults);
  const share = Math.min(positive(quote.childShare), 100) / 100;
  return {
    adults,
    children,
    staff,
    free,
    share,
    total: adults + children,
    // a child counts for a part, both in the price and in the quantities
    portions: adults + staff + children * share,
    paying: adults - free + children * share,
  };
}

// The cost of a portion comes from the sheet as it is today. If the sheet has been
// deleted, the last known cost stays.
export function getItemCost(item, library) {
  const sheet = library?.[item.source]?.find(({ id }) => id === item.sheetId);
  if (sheet) {
    const { portionCost, incomplete } =
      item.source === "drink" ? calculateDrink(sheet) : calculateSheet(sheet);
    if (portionCost !== null && incomplete === 0) return portionCost;
  }
  const cost = toNumber(item.cost);
  return cost !== null && cost >= 0 ? cost : null;
}

const removeVat = (value, vat) => value / (1 + vat / 100);

export function calculateQuote(quote, library, adults) {
  const guests = countGuests(quote, adults);
  const vat = toNumber(quote.vat);
  const price = toNumber(quote.price);
  const target = toNumber(quote.target);

  const menu = quote.menu.map((item) => {
    if (isItemBlank(item)) return { id: item.id, status: "empty" };
    const cost = getItemCost(item, library);
    const quantity = positive(item.quantity);
    const isOk = cost !== null && quantity > 0;
    return {
      id: item.id,
      status: isOk ? "ok" : "incomplete",
      cost,
      quantity,
      portions: guests.portions * quantity,
    };
  });
  const menuCost = menu.reduce(
    (sum, row) => sum + (row.status === "ok" ? row.cost * row.quantity : 0),
    0
  );

  const extras = quote.extras.map((item) => {
    if (isExtraBlank(item)) return { id: item.id, status: "empty", cost: 0, total: 0, net: 0 };
    const cost = toNumber(item.cost);
    const quantity = positive(item.quantity) * (item.perGuest ? guests.total : 1);
    const unitPrice = toNumber(item.price);
    const total = unitPrice > 0 ? unitPrice * quantity : 0;
    return {
      id: item.id,
      // what is only sold can have no cost, but it must have a name for the customer
      status: item.name.trim() && (cost !== null || unitPrice > 0) ? "ok" : "incomplete",
      quantity,
      cost: Math.max(0, cost ?? 0) * quantity,
      total,
      net: removeVat(total, positive(item.vat || quote.vat)),
    };
  });

  const extrasCost = extras.reduce((sum, row) => sum + row.cost, 0);
  const extrasNet = extras.reduce((sum, row) => sum + row.net, 0);
  const extrasTotal = extras.reduce((sum, row) => sum + row.total, 0);
  const cost = menuCost * guests.portions + extrasCost;
  const hasGuests = guests.paying > 0;
  const hasCost = hasGuests && cost > 0;

  // the price of the menu, VAT included, that brings this amount after the VAT
  const toPrice = (net) =>
    Math.max(0, ((net - extrasNet) * (1 + (vat ?? 0) / 100)) / guests.paying);

  // rounded, so the lines of the PDF and the total always agree
  const childPrice = price > 0 ? Math.round(price * guests.share * 100) / 100 : null;
  const menuTotal =
    price > 0 && hasGuests
      ? price * (guests.adults - guests.free) + childPrice * guests.children
      : null;
  const net = menuTotal === null ? null : removeVat(menuTotal, vat ?? 0) + extrasNet;
  const margin = net === null || !hasCost ? null : net - cost;
  const hasTarget = target > 0 && target < 100;

  return {
    guests,
    menu,
    extras,
    menuCost, // one adult, only food and drinks
    extrasCost,
    extrasTotal,
    cost,
    costPerPaying: hasCost ? cost / guests.paying : null,
    price: price > 0 ? price : null,
    childPrice,
    menuTotal,
    total: menuTotal === null ? null : menuTotal + extrasTotal,
    net,
    margin,
    marginShare: margin === null || net <= 0 ? null : (margin / net) * 100,
    minimumPrice: hasCost ? toPrice(cost) : null,
    suggestedPrice: hasCost && hasTarget ? toPrice(cost / (1 - target / 100)) : null,
    target: hasTarget ? target : null,
    vat: vat !== null && vat >= 0 && vat < 100 ? vat : null,
    count: [...menu, ...extras].filter(({ status }) => status === "ok").length,
    incomplete: [...menu, ...extras].filter(({ status }) => status === "incomplete").length,
  };
}

// Only what the customer may read. The PDF of the quote is made from this and
// from the fields of the event: costs and margin never get there.
export function getClientOffer(quote, result) {
  const menu = courses
    .map((course) => ({
      course,
      names: quote.menu
        .filter((item) => item.course === course && item.name.trim())
        .map((item) => item.name.trim()),
    }))
    .filter(({ names }) => names.length > 0);

  const named = quote.extras
    .map((item, index) => ({ item, row: result.extras[index] }))
    .filter(({ item }) => item.name.trim());
  const { adults, children, free } = result.guests;

  return {
    menu,
    included: named
      .filter(({ item, row }) => row.total === 0 && item.isShown)
      .map(({ item }) => item.name.trim()),
    lines: [
      { kind: "adults", quantity: adults - free, price: result.price, total: result.price * (adults - free) },
      { kind: "children", quantity: children, price: result.childPrice, total: result.childPrice * children },
      { kind: "free", quantity: free, price: 0, total: 0 },
      ...named
        .filter(({ row }) => row.total > 0)
        .map(({ item, row }) => ({
          kind: "extra",
          name: item.name.trim(),
          quantity: row.quantity,
          price: toNumber(item.price),
          total: row.total,
        })),
    ].filter(({ quantity }) => quantity > 0),
    total: result.total,
  };
}

// The same price with fewer or more guests: what is fixed weighs differently
export function compareGuests(quote, library) {
  const now = whole(quote.adults);
  if (now < 4) return [];
  const numbers = [0.5, 0.75, 0.9, 1, 1.1, 1.25].map((part) => Math.round(now * part));
  return [...new Set(numbers)].map((adults) => {
    const { margin, marginShare, minimumPrice } = calculateQuote(quote, library, adults);
    return { adults, isNow: adults === now, margin, marginShare, minimumPrice };
  });
}

// Everything the kitchen and the bar need for the event, waste included. The
// same ingredient in two sheets becomes one line.
export function getShoppingList(quote, library) {
  const { portions } = countGuests(quote);
  const lines = new Map();
  quote.menu.forEach((item) => {
    const sheet = library?.[item.source]?.find(({ id }) => id === item.sheetId);
    if (!sheet) return;
    const result = item.source === "drink" ? calculateDrink(sheet) : calculateSheet(sheet);
    if (!result.portions) return;
    const times = (portions * positive(item.quantity)) / result.portions;
    result.rows.forEach((row, index) => {
      if (row.status !== "ok") return;
      const name = sheet.ingredients[index].name.trim();
      if (!name) return;
      const key = `${name.toLowerCase()}|${row.baseUnit}`;
      const line = lines.get(key) ?? { name, unit: row.baseUnit, source: item.source, amount: 0 };
      line.amount += row.gross * times;
      lines.set(key, line);
    });
  });
  // first the kitchen, then the bar
  return [...lines.values()].sort(
    (a, b) => b.source.localeCompare(a.source) || a.name.localeCompare(b.name)
  );
}

// ----- SAVED AND IMPORTED DATA -----

const dateText = (value) => (/^\d{4}-\d{2}-\d{2}$/.test(value ?? "") ? value : "");
const list = (value) =>
  Array.isArray(value) ? value.filter((item) => item && typeof item === "object") : [];

export function cleanQuote(data) {
  if (!data || typeof data !== "object" || !Array.isArray(data.menu)) return null;
  const menu = list(data.menu).slice(0, 100).map((item) =>
    createMenuItem({
      course: courses.includes(item.course) ? item.course : "other",
      name: text(item.name, 80),
      source: ["food", "drink"].includes(item.source) ? item.source : "",
      sheetId: text(item.sheetId, 64),
      cost: numberText(item.cost),
      quantity: numberText(item.quantity),
    })
  );
  const extras = list(data.extras).slice(0, 100).map((item) =>
    createExtra({
      name: text(item.name, 80),
      perGuest: item.perGuest === true,
      quantity: numberText(item.quantity),
      cost: numberText(item.cost),
      price: numberText(item.price),
      vat: numberText(item.vat),
      isShown: item.isShown !== false,
    })
  );
  return createQuote({
    id: text(data.id, 64) || createId(),
    updatedAt: Number.isFinite(data.updatedAt) ? data.updatedAt : 0,
    ...Object.fromEntries(
      ["name", "business", "client", "place"].map((field) => [field, text(data[field], 80)])
    ),
    businessContacts: text(data.businessContacts, 200),
    clientContacts: text(data.clientContacts, 200),
    date: dateText(data.date),
    expires: dateText(data.expires),
    confirmBy: dateText(data.confirmBy),
    time: /^\d{2}:\d{2}$/.test(data.time ?? "") ? data.time : "",
    ...Object.fromEntries(
      ["adults", "children", "childShare", "staff", "free", "price", "vat", "target", "deposit", "minimum"].map(
        (field) => [field, numberText(data[field])]
      )
    ),
    diets: text(data.diets, 500),
    payment: text(data.payment, 200),
    terms: text(data.terms, 3000),
    menu: menu.length ? menu : [createMenuItem()],
    extras: extras.length ? extras : [createExtra()],
  });
}

export const QUOTE_BACKUP_TYPE = "thefoodit-quotes";

// The backup of this page and the full one of the settings. null = another file.
export function readQuotesBackup(fileText) {
  try {
    const data = JSON.parse(fileText);
    if (data?.type === FULL_BACKUP_TYPE) return list(data.quotes).map(cleanQuote).filter(Boolean);
    if (data?.type !== QUOTE_BACKUP_TYPE || !Array.isArray(data.sheets)) return null;
    return data.sheets.map(cleanQuote).filter(Boolean);
  } catch {
    return null;
  }
}
