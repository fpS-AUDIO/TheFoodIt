// The yield test of a piece of meat, with the weights measured by the cook.
// The fields are texts with the dot ("12.50"); null = not possible to say yet.

function toPositive(text) {
  const value = Number(text);
  return text !== "" && Number.isFinite(value) && value > 0 ? value : null;
}

export function calculateYield({ bought, clean, cooked, price }) {
  const boughtKg = toPositive(bought);
  const cleanKg = toPositive(clean);
  const cookedKg = toPositive(cooked);
  const pricePerKg = toPositive(price);

  // a part can't weigh more than the whole
  const isWrong =
    (boughtKg !== null && cleanKg !== null && cleanKg > boughtKg) ||
    (cleanKg !== null && cookedKg !== null && cookedKg > cleanKg);

  const hasClean = !isWrong && boughtKg !== null && cleanKg !== null;
  const hasCooked = !isWrong && cleanKg !== null && cookedKg !== null;
  const spent = hasClean && pricePerKg !== null ? boughtKg * pricePerKg : null;

  return {
    isWrong,
    waste: hasClean ? (1 - cleanKg / boughtKg) * 100 : null,
    cookingLoss: hasCooked ? (1 - cookedKg / cleanKg) * 100 : null,
    cleanPrice: spent !== null ? spent / cleanKg : null,
    cookedPrice: spent !== null && hasCooked ? spent / cookedKg : null,
  };
}
