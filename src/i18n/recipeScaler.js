import { pick } from "./language";

const it = {
  title: "Ricalcolo porzioni",
  intro:
    "Porta la ricetta ai coperti che ti servono, alla teglia che usi o all'ingrediente che hai. Le dosi cambiano mentre scrivi.",

  noName: "Ricetta senza nome",

  start: {
    open: "Apri una scheda del food cost",
    choose: "Scegli una scheda",
    paste: "Incolla una ricetta",
    clear: "Svuota",
    clearConfirm: "Vuoi svuotare la ricetta su cui stai lavorando?",
    replaceConfirm: "La ricetta che stai scrivendo verrà sostituita. Continuo?",
    example: "Prova con un esempio",
  },

  paste: {
    title: "Incolla gli ingredienti, uno per riga",
    hint: "Capisce righe come \"400 g di farina\", \"Uova 2\", \"1/2 litro di latte\" o \"Sale q.b.\". Poi controlla sempre che le dosi siano giuste.",
    placeholder: "500 g di farina\n250 g di burro\n2 uova\nSale q.b.",
    add: "Leggi gli ingredienti",
    cancel: "Annulla",
    nothing: "Non ho trovato ingredienti da leggere.",
    done: (count, missing) =>
      `${count === 1 ? "1 ingrediente letto" : `${count} ingredienti letti`}${
        missing ? `, ${missing} senza quantità` : ""
      }. Controlla le dosi.`,
  },

  recipe: {
    title: "La ricetta",
    name: "Nome",
    namePlaceholder: "Es. Pasta frolla",
    portions: "Porzioni di partenza",
  },

  target: {
    title: "Quanto ne vuoi fare",
    mode: "Calcola in base a",
    modes: { portions: "Porzioni", pan: "Teglia", ingredient: "Ingrediente" },
    wanted: "Porzioni che vuoi",
    from: "Teglia della ricetta",
    to: "Teglia che usi",
    shape: "Forma",
    shapes: {
      round: "Tonda",
      rect: "Rettangolare",
      gn11: "Gastronorm 1/1",
      gn12: "Gastronorm 1/2",
      gn21: "Gastronorm 2/1",
      t6040: "Teglia 60×40",
    },
    diameter: "Diametro",
    width: "Lato 1",
    length: "Lato 2",
    count: "Quante",
    panHint: "Vale se l'impasto resta alto uguale. Per le Gastronorm conta la misura esterna.",
    ingredient: "Ingrediente che hai",
    available: "Quantità che hai",
    unit: "Unità",
    ingredientHint: "Tutta la ricetta si adatta a quello che hai in casa.",
    chooseIngredient: "Scegli",
  },

  result: {
    factor: "Moltiplica per",
    portions: (count) => (count === "1" ? "1 porzione" : `${count} porzioni`),
    weight: "Peso totale",
    portionWeight: "Peso a porzione",
    weightHint: "Solo ingredienti in g e kg, a crudo.",
    cost: "Costo ingredienti",
    waiting: {
      portions: "Scrivi le porzioni di partenza e quelle che vuoi.",
      pan: "Scrivi le misure delle due teglie.",
      ingredient: "Scegli un ingrediente con la sua dose e scrivi quanto ne hai.",
    },
    missing: (count) =>
      count === 1 ? "A 1 ingrediente manca la dose." : `A ${count} ingredienti manca la dose.`,
    bigChange:
      "Il cambio è grande: sale, spezie, lieviti, addensanti e liquidi non sempre crescono in proporzione. Parti con meno, assaggia e correggi. Cambiano anche i tempi di cottura.",
  },

  ingredients: {
    title: "Ingredienti",
    hint: "Segna \"Fissa\" le dosi che non devono cambiare, come una foglia di alloro.",
    name: "Ingrediente",
    quantity: "Dose",
    unit: "Unità",
    fixed: "Fissa",
    scaled: "Nuova dose",
    row: (number) => `Ingrediente ${number}`,
    add: "Aggiungi ingrediente",
    remove: (name) => `Togli ${name}`,
    removed: (name) => `Hai tolto ${name}.`,
    undo: "Annulla",
    missing: "Manca la dose",
    uneven: (low, high) =>
      low === 0 ? "Arrotonda a 1 o pesa la parte" : `Arrotonda a ${low} o ${high}`,
    toBuy: (dose) => `Da comprare: ${dose}`,
  },

  actions: {
    kitchen: "Pesa in cucina",
    pdf: "Scarica il PDF",
    copy: "Copia la lista",
    copied: "Lista copiata: ora puoi incollarla in un messaggio.",
    copyError: "Non è stato possibile copiare la lista.",
    save: "Salva nel food cost",
    saved: (name) => `"${name}" è tra le schede del food cost.`,
    saveError: "Non è stato possibile salvare la scheda.",
    saveHint: "Crea una scheda nuova con queste dosi. I cucchiai diventano ml.",
    needData: "Prima completa le dosi e scegli quanto ne vuoi fare.",
    draft: "La ricetta resta in questo browser finché non la svuoti.",
  },

  kitchen: {
    title: "Pesa e spunta",
    close: "Chiudi",
    done: (done, total) => `${done} di ${total}`,
    screenOn: "Lo schermo resta acceso.",
    reset: "Togli le spunte",
  },

  pdf: {
    kind: "Ricetta ricalcolata",
    info: (portions, factor) =>
      [portions, `dosi x ${factor}`].filter(Boolean).join("  |  "),
    columns: { name: "Ingrediente", original: "Ricetta", scaled: "Nuova dose" },
    notes: "Note",
    noteWarning: "Dosi in proporzione: assaggia e controlla prima di preparare grandi quantità.",
    footer: "Creato con https://thefoodit.com/ - Dosi da verificare prima dell'uso.",
    page: (number, total) => `Pagina ${number} di ${total}`,
    fileName: (name) => `porzioni-${name || "ricetta"}.pdf`,
    error: "Non è stato possibile creare il PDF. Riprova.",
    characters: "Il PDF è pronto, ma alcuni caratteri non latini sono diventati \"?\".",
  },

  sheet: {
    name: (name, portions) => (portions ? `${name} (${portions})` : `${name} (ricalcolata)`),
    toTaste: "Quanto basta",
  },

  example: {
    name: "Pasta frolla (esempio)",
    portions: "8",
    wanted: "20",
    panFrom: { shape: "round", a: "24", b: "", count: "1" },
    panTo: { shape: "gn11", a: "", b: "", count: "1" },
    ingredients: [
      { name: "Farina", quantity: "500", unit: "g" },
      { name: "Burro", quantity: "250", unit: "g" },
      { name: "Zucchero a velo", quantity: "200", unit: "g" },
      { name: "Uova", quantity: "2", unit: "piece" },
      { name: "Sale", quantity: "", unit: "toTaste" },
    ],
  },

  disclaimer:
    "Il ricalcolo è una proporzione matematica e può contenere errori. Controlla le dosi prima di preparare grandi quantità, soprattutto se hai incollato la ricetta. Per gli allergeni verifica sempre etichette e fornitori.",
};

export default pick({ it });
