import { pick } from "./language";
import { contactIt } from "./contacts";

// Links are written as [text](address)
const it = {
  title: "Impostazioni",
  intro: "Tutto quello che scegli qui resta in questo browser.",

  theme: {
    title: "Aspetto",
    label: "Tema",
    options: { auto: "Come il dispositivo", light: "Chiaro", dark: "Scuro" },
  },

  defaults: {
    title: "Valori abituali",
    hint: "Compaiono già scritti in ogni nuova scheda di food cost e beverage cost. Le schede che hai già non cambiano.",
    vat: "IVA compresa nei prezzi",
    target: "Food cost obiettivo",
    beverageTarget: "Beverage cost obiettivo",
    vatExample: "Es. 10",
    targetExample: "Es. 30",
    beverageTargetExample: "Es. 20",
    wrong: "Scrivi una percentuale tra 1 e 100, o lascia vuoto. L'IVA deve essere sotto 100.",
    note: "Per l'aliquota giusta chiedi al tuo commercialista.",
  },

  data: {
    title: "I tuoi dati",
    hint: "Sono solo in questo browser. Se lo svuoti o cambi dispositivo li perdi: esporta ogni tanto un backup.",
    export: "Esporta backup",
    import: "Importa backup",
    fileName: (date) => `thefoodit-backup-${date}.json`,
    exported: "Backup creato: conservalo in un posto sicuro.",
    wrongFile: "Questo file non è un backup di TheFoodIt.",
    imported: (count) =>
      `Backup importato: ${
        count === 0 ? "nessuna scheda nuova" : count === 1 ? "1 scheda" : `${count} schede`
      }.`,
    recipeKept: "In Porzioni c'era già una ricetta: ho lasciato quella.",

    sheets: "Schede del food cost",
    sheetsCount: (count) =>
      count === 0 ? "Nessuna" : count === 1 ? "1 scheda" : `${count} schede`,
    drinks: "Schede del beverage cost",
    recipe: "Ricetta in Porzioni",
    recipeNone: "Nessuna",
    recipeNoName: "Ricetta senza nome",
    delete: "Elimina",

    all: "Cancella tutto",
    allHint: "Tutte le schede, ricetta, valori abituali e preferenze.",
  },

  confirm: {
    sheets: {
      title: "Eliminare tutte le schede?",
      text: (count) =>
        `${
          count === 1 ? "Stai per eliminare 1 scheda" : `Stai per eliminare ${count} schede`
        } del food cost. Non si possono recuperare, a meno di avere un backup.`,
    },
    drinks: {
      title: "Eliminare tutte le bevande?",
      text: (count) =>
        `${
          count === 1 ? "Stai per eliminare 1 scheda" : `Stai per eliminare ${count} schede`
        } del beverage cost. Non si possono recuperare, a meno di avere un backup.`,
    },
    recipe: {
      title: "Eliminare la ricetta?",
      text: () => "Stai per svuotare la ricetta che hai in Porzioni.",
    },
    all: {
      title: "Cancellare tutto?",
      text: () =>
        "Stai per cancellare tutto quello che TheFoodIt ha salvato in questo browser. Non si può recuperare, a meno di avere un backup.",
    },
    export: "Prima esporta un backup",
    cancel: "Annulla",
    done: "Dati eliminati.",
  },

  info: {
    title: "Informazioni",
    version: (date) => `Versione del ${date}`,
    links: [
      "[Privacy e cookie](/privacypolicy)",
      "[Note legali](/terms)",
      "[Chi sono](/about)",
      "[Licenze di terzi](/third-party-licenses.txt)",
    ],
    report: `Hai trovato un errore? Per segnalarlo ${contactIt}.`,
  },
};

export default pick({ it });
