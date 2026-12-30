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
      "Calcola il food cost dei tuoi piatti e scarica la scheda in PDF. Strumenti gratuiti creati da uno chef professionista, anche per bevande, preventivi, porzioni e tagli di carne.",
  },
  {
    path: "/foodcost",
    lang: "it",
    title: "Calcolo food cost con scheda in PDF | TheFoodIt",
    description:
      "Calcola gratis food cost, scarti, margine e prezzo di vendita di un piatto. Salva le schede tecniche nel browser e scaricale in PDF.",
  },
  {
    path: "/beverage-cost",
    lang: "it",
    title: "Calcolo beverage cost: drink, vino, birra, caffè | TheFoodIt",
    description:
      "Calcola gratis il beverage cost di cocktail, calici, birra alla spina e caffè: costo a drink, margine, prezzo e dosi per bottiglia. Con scheda in PDF.",
  },
  {
    path: "/preventivi",
    lang: "it",
    title: "Preventivo per eventi e gruppi al ristorante | TheFoodIt",
    description:
      "Crea gratis il preventivo per matrimoni, compleanni e cene aziendali: menu, bevande, extra, costi e margine. PDF per il cliente e scheda per la cucina.",
  },
  {
    path: "/tagli-di-carne",
    lang: "it",
    title: "Tagli di carne bovina e suina: mappa e cotture | TheFoodIt",
    description:
      "Mappa interattiva dei tagli di bovino e suino: dove si trovano, altri nomi, cotture adatte e prova di resa da portare nel food cost.",
  },
  {
    path: "/recipescaler",
    lang: "it",
    title: "Ricalcolo porzioni e dosi delle ricette | TheFoodIt",
    description:
      "Ricalcola le dosi di una ricetta per porzioni, per teglia o per l'ingrediente che hai. Incolla la ricetta, vedi subito le nuove dosi e scarica il PDF.",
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
