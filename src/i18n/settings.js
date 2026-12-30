import { pick } from "./language";
import { contactIt } from "./contacts";

// Links are written as [text](address)
const countDeleted = (count, one, many) =>
  `Stai per eliminare ${count === 1 ? `1 ${one}` : `${count} ${many}`}. Senza un backup non si torna indietro.`;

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
    hint: "Sono solo in questo browser. Se lo svuoti o cambi dispositivo li perdi: esporta ogni tanto un backup. Se usi i Preventivi, il file contiene anche i dati dei tuoi clienti.",
    export: "Esporta backup",
    import: "Importa backup",
    fileName: (date) => `thefoodit-backup-${date}.json`,
    exported: "Backup creato: conservalo in un posto sicuro.",
    wrongFile: "Questo file non è un backup di TheFoodIt.",
    imported: (count) =>
      `Backup importato: ${
        count === 0 ? "niente di nuovo" : count === 1 ? "1 elemento" : `${count} elementi`
      }.`,
    recipeKept: "In Porzioni c'era già una ricetta: ho lasciato quella.",

    sheets: "Schede del food cost",
    count: (name, count) => {
      if (count === 0) return name === "quotes" ? "Nessuno" : "Nessuna";
      if (name === "quotes") return count === 1 ? "1 preventivo" : `${count} preventivi`;
      return count === 1 ? "1 scheda" : `${count} schede`;
    },
    drinks: "Schede del beverage cost",
    quotes: "Preventivi",
    recipe: "Ricetta in Porzioni",
    recipeNone: "Nessuna",
    recipeNoName: "Ricetta senza nome",
    delete: "Elimina",

    all: "Cancella tutto",
    allHint: "Tutte le schede, i preventivi, ricetta, valori abituali e preferenze.",
  },

  confirm: {
    sheets: {
      title: "Eliminare tutte le schede?",
      text: (count) => countDeleted(count, "scheda del food cost", "schede del food cost"),
    },
    drinks: {
      title: "Eliminare tutte le bevande?",
      text: (count) =>
        countDeleted(count, "scheda del beverage cost", "schede del beverage cost"),
    },
    quotes: {
      title: "Eliminare tutti i preventivi?",
      text: (count) =>
        countDeleted(count, "preventivo", "preventivi, con i dati dei clienti che contengono"),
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
