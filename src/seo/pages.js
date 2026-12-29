// Title and description of every public page. Used by the browser (Seo.jsx)
// and by the build (scripts/seo-plugin.mjs), which writes them in the HTML files,
// sitemap.xml and robots.txt.
// "lang" is the language the page is written in.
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
    lang: "it",
    title: "Calcolo food cost con scheda in PDF | TheFoodIt",
    description:
      "Calcola gratis food cost, scarti, margine e prezzo di vendita di un piatto. Salva le schede tecniche nel browser e scaricale in PDF.",
  },
  {
    path: "/recipescaler",
    lang: "it",
    title: "Ricalcolo porzioni e dosi delle ricette | TheFoodIt",
    description:
      "Adatta le dosi di una ricetta al numero di porzioni che ti serve. Gratis, senza registrazione e con un PDF da portare in cucina.",
  },
  {
    path: "/unitconverter",
    lang: "it",
    title: "Convertitore cucina: cup, once e °F | TheFoodIt",
    description:
      "Converti cup, once, libbre, cucchiai e gradi Fahrenheit in millilitri, grammi e gradi Celsius. Gratis e semplice, utile con le ricette straniere.",
  },
  {
    path: "/kcalcalculator",
    lang: "it",
    title: "Calcolo calorie giornaliere: BMR e TDEE | TheFoodIt",
    description:
      "Stima BMI, metabolismo basale, fabbisogno calorico giornaliero e macronutrienti. Solo per adulti: sono stime generali, non un consiglio medico.",
  },
  {
    path: "/about",
    lang: "it",
    title: "Chi sono: lo chef dietro TheFoodIt",
    description:
      "TheFoodIt è creato da Alexander Ivanov, chef professionista con più di 10 anni di esperienza in cucina. La storia del progetto, i crediti e i contatti.",
  },
  {
    path: "/privacypolicy",
    lang: "it",
    title: "Privacy e cookie | TheFoodIt",
    description:
      "Che cosa salva TheFoodIt nel tuo browser, quali dati tecnici riceve l'hosting e come cancellare i tuoi dati. Nessun cookie pubblicitario o di tracciamento.",
  },
  {
    path: "/terms",
    lang: "it",
    title: "Note legali e condizioni d'uso | TheFoodIt",
    description:
      "Condizioni d'uso degli strumenti gratuiti di TheFoodIt: limiti dei calcoli, allergeni, salute, diritti d'autore, licenze e segnalazioni.",
  },
];

// Pages that search engines should not list
export const privatePages = {
  "/settings": { lang: "it", title: "Impostazioni | TheFoodIt" },
  "*": { lang: "it", title: "Pagina non trovata | TheFoodIt" },
};
