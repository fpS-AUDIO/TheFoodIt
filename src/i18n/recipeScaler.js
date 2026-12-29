import { pick } from "./language";

const it = {
  title: "Ricalcolo porzioni",
  intro:
    "Porta una ricetta al numero di porzioni che ti serve. Scrivi per quante porzioni è la ricetta e quante ne vuoi: le dosi si aggiornano in proporzione.",

  form: {
    title: "La tua ricetta",
    subtitle: "Inserisci le dosi di partenza e le porzioni che vuoi ottenere.",
    initial: "Porzioni di partenza",
    desired: "Porzioni desiderate",
    quantity: "Quantità",
    unit: "Unità",
    ingredient: "Ingrediente",
    add: "+ Aggiungi ingrediente",
    remove: "Togli l'ultimo ingrediente",
    submit: "Ricalcola le dosi",
  },

  errors: {
    portions:
      "Le porzioni di partenza e quelle desiderate devono essere maggiori di zero.",
    ingredients:
      "Controlla gli ingredienti: servono nome, unità e una quantità maggiore di zero.",
  },

  results: {
    title: (portions) => `Ingredienti per ${portions} porzioni:`,
    pdf: "Scarica il PDF",
    again: "Nuovo ricalcolo",
  },

  pdf: {
    footer: "Creato con https://thefoodit.com/ - Dosi da verificare prima dell'uso.",
    fileName: "ricetta-ricalcolata.pdf",
  },

  disclaimer:
    "Il ricalcolo è solo proporzionale e può contenere errori. Lieviti, sale, spezie e tempi di cottura possono richiedere una correzione a mano.",
};

export default pick({ it });
