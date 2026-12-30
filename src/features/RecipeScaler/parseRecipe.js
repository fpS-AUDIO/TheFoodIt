// Reads a list of ingredients pasted by the user, one per line:
// "400 g di spaghetti", "Farina 1,5 kg", "2 uova", "Sale q.b."
// What it doesn't understand becomes an ingredient without quantity, so the
// page asks for it: it never guesses.

const unitWords = {
  g: ["g", 1], gr: ["g", 1], grammi: ["g", 1], grammo: ["g", 1],
  hg: ["g", 100], etto: ["g", 100], etti: ["g", 100],
  kg: ["kg", 1], chilo: ["kg", 1], chili: ["kg", 1],
  ml: ["ml", 1], cl: ["ml", 10], dl: ["ml", 100],
  l: ["l", 1], lt: ["l", 1], litro: ["l", 1], litri: ["l", 1],
  cucchiaio: ["tbsp", 1], cucchiai: ["tbsp", 1],
  cucchiaino: ["tsp", 1], cucchiaini: ["tsp", 1],
  pz: ["piece", 1], pezzo: ["piece", 1], pezzi: ["piece", 1],
};

const fractions = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };

const NUMBER = "(?:\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?\\s?[½¼¾⅓⅔]?|[½¼¾⅓⅔])";
const UNIT = `(?:${Object.keys(unitWords).sort((a, b) => b.length - a.length).join("|")})`;

const quantityFirst = new RegExp(`^(${NUMBER})\\s*(?:(${UNIT})(?![a-zà-ù])\\.?)?\\s*(.*)$`, "i");
const quantityLast = new RegExp(
  `^(.*?[a-zà-ù)])[\\s,:;–-]+(${NUMBER})\\s*(?:(${UNIT})\\.?)?$`,
  "i"
);
const range = /\d\s*[-–]\s*\d|\d\s+(?:o|a)\s+\d/i;
const toTaste = /[\s,:(–-]*\b(?:q\.?\s?b\.?|quanto basta)(?![a-zà-ù])\)?/i;

function readNumber(word, unit) {
  const value = word.trim();
  const special = value.match(/[½¼¾⅓⅔]$/)?.[0];
  if (special) return (Number(value.slice(0, -1).trim().replace(",", ".")) || 0) + fractions[special];
  const parts = value.match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);
  if (parts) return Number(parts[3]) ? Number(parts[1] ?? 0) + parts[2] / parts[3] : null;
  // in Italian 1.500 g is one thousand five hundred
  if (/^\d{1,3}\.\d{3}$/.test(value) && (unit === "g" || unit === "ml"))
    return Number(value.replace(".", ""));
  return Number(value.replace(",", "."));
}

function cleanName(name) {
  const cleaned = name
    .replace(/^(?:di\s+|d['’]\s*)/i, "")
    .replace(/^[\s,:;–-]+|[\s,:;–-]+$/g, "")
    .slice(0, 80);
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function parseLine(line) {
  if (toTaste.test(line))
    return { name: cleanName(line.replace(toTaste, " ")), quantity: "", unit: "toTaste" };

  const unknown = { name: cleanName(line), quantity: "", unit: "g" };
  if (range.test(line)) return unknown;

  const first = line.match(quantityFirst);
  const last = first ? null : line.match(quantityLast);
  if (!first && !last) return unknown;

  const [number, unitWord, name] = first
    ? [first[1], first[2], first[3]]
    : [last[2], last[3], last[1]];
  const [unit, size] = unitWords[unitWord?.toLowerCase()] ?? ["piece", 1];
  const value = readNumber(number, unit);
  if (!value || !cleanName(name)) return unknown;
  return {
    name: cleanName(name),
    quantity: String(Number((value * size).toFixed(3))),
    unit,
  };
}

export function parseRecipe(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-–•*·▪◦]\s*/, "").replace(/\s+/g, " ").trim())
    // empty lines and titles such as "Per la salsa:"
    .filter((line) => line && !line.endsWith(":"))
    .slice(0, 200)
    .map(parseLine)
    .filter(({ name }) => name);
}
