// Title and description of every public page. Used by the browser (Seo.jsx)
// and by the build (scripts/seo-plugin.mjs), which writes them in the HTML files,
// sitemap.xml and robots.txt.
// "lang" is the language the page is written in: the tools are still in English.
export const SITE_URL = "https://thefoodit.com";

export const pages = [
  {
    path: "/",
    lang: "it",
    title: "Calcolo food cost gratis per chef e ristoratori | TheFoodIt",
    description:
      "Calcola il food cost dei tuoi piatti e scarica la scheda in PDF. Strumenti gratuiti creati da uno chef professionista: porzioni, conversioni e calorie.",
  },
  {
    path: "/foodcost",
    lang: "en",
    title: "Food Cost Calculator with PDF Sheet | TheFoodIt",
    description:
      "Free food cost calculator for chefs and restaurants. Enter ingredients and prices, get the cost per portion and the food cost percentage, download the PDF.",
  },
  {
    path: "/recipescaler",
    lang: "en",
    title: "Recipe Scaler: Adjust Recipe Portions | TheFoodIt",
    description:
      "Scale any recipe up or down to the number of portions you need. Free, no registration, with a PDF you can take to the kitchen.",
  },
  {
    path: "/unitconverter",
    lang: "en",
    title: "Kitchen Unit Converter: Cups, Ounces, °F | TheFoodIt",
    description:
      "Convert cups, ounces, pounds, tablespoons, millilitres, grams and oven temperatures. A free and simple converter for the kitchen.",
  },
  {
    path: "/kcalcalculator",
    lang: "en",
    title: "Daily Calorie Calculator: BMR and TDEE | TheFoodIt",
    description:
      "Estimate your BMI, BMR, TDEE and macronutrients. For adults only: the results are general estimates, not medical advice.",
  },
  {
    path: "/about",
    lang: "en",
    title: "About TheFoodIt and the Cook Behind It",
    description:
      "TheFoodIt is made by Alexander Ivanov, a professional cook with more than 10 years of experience in the kitchen. Story, credits and contacts.",
  },
  {
    path: "/privacypolicy",
    lang: "en",
    title: "Privacy Policy | TheFoodIt",
    description:
      "What TheFoodIt saves in your browser, which technical data the hosting receives, and how to delete your data. No advertising or tracking cookies.",
  },
];

// Pages that search engines should not list
export const privatePages = {
  "/settings": { lang: "en", title: "Settings | TheFoodIt" },
  "*": { lang: "it", title: "Pagina non trovata | TheFoodIt" },
};
