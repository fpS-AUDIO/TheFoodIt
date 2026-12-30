import food from "./foodCost";
import { pick } from "./language";

// The texts that are the same as the food cost come from there
const it = {
  title: "Beverage cost",
  intro:
    "Drink, calici, birra alla spina e caffè: scrivi quanto paghi la bottiglia o la confezione e quanto ne usi. Costo, percentuale e margine si aggiornano subito.",

  noName: "Bevanda senza nome",
  copyOf: food.copyOf,

  archive: {
    ...food.archive,
    title: "Le tue bevande",
    noFoodCost: "beverage cost da completare",
    foodCost: (value) => `beverage cost ${value}%`,
    fileName: (date) => `thefoodit-bevande-${date}.json`,
    wrongFile: "Questo file non è un backup delle bevande di TheFoodIt.",
  },

  status: food.status,

  dish: {
    title: "La bevanda",
    name: "Nome",
    namePlaceholder: "Es. Gin tonic, Calice di rosso",
    portions: "Drink preparati",
    portionsPlaceholder: "1",
    price: "Prezzo di vendita",
    pricePlaceholder: "8",
    vat: "IVA compresa nel prezzo",
    vatHint:
      "\"Drink preparati\" è 1 per un drink solo; scrivi di più per una caraffa o un premix. Se il prezzo è quello del menu, scrivi l'aliquota IVA; se è già senza IVA, lascia vuoto.",
  },

  ingredients: {
    ...food.ingredients,
    title: "Che cosa ci metti",
    hint: "Per ogni prodotto scrivi la dose usata, quanto costa la confezione e quanto contiene: bottiglia da 70 cl, fusto da 30 l, sacchetto da 1 kg, cassa da 24 pezzi.",
    name: "Prodotto",
    quantity: "Dose",
    packPrice: "Prezzo confezione",
    packSize: "Contiene",
    packUnit: "Unità della confezione",
    waste: "Sfrido",
    row: (number) => `Prodotto ${number}`,
    add: "Aggiungi prodotto",
    drinks: (count) =>
      count === 1 ? "1 dose a confezione" : `${count} dosi a confezione`,
    missing: {
      quantity: "manca la dose",
      packPrice: "manca il prezzo della confezione",
      packSize: "manca quanto contiene",
      waste: "lo sfrido deve essere sotto 100%",
    },
  },

  details: {
    ...food.details,
    title: "Allergeni e preparazione",
    allergensHint:
      "Segnali tu, controllando etichette e schede dei fornitori: anche le bevande possono contenerne, per esempio i solfiti nel vino o il glutine nella birra. È un promemoria: non sostituisce le informazioni obbligatorie per i clienti.",
    method: "Preparazione",
    methodPlaceholder: "Es. Riempi il bicchiere di ghiaccio, versa il gin...",
  },

  results: {
    ...food.results,
    empty: "Inserisci dose, prezzo e contenuto della confezione: il costo compare qui mentre scrivi.",
    startFrom: "Oppure parti da un modello:",
    portionCost: "Costo a drink",
    totalCost: "Costo della preparazione",
    foodCost: "Beverage cost",
    noPrice: "Scrivi il prezzo di vendita per vedere il beverage cost.",
    noPortions: "Scrivi quanti drink prepari con queste dosi.",
    marginNegative: "Il prezzo non copre i prodotti: mancano",
    target: "Beverage cost che vuoi raggiungere",
    targetHint: "Il 20% è solo un punto di partenza: scegli il valore adatto al tuo locale e al tipo di bevanda.",
    others: "Altri prodotti",
    incomplete: (count) =>
      count === 1
        ? "Risultato parziale: 1 prodotto è da completare."
        : `Risultato parziale: ${count} prodotti sono da completare.`,
  },

  pdf: {
    ...food.pdf,
    kitchen: "PDF per il bar, senza costi",
    needData: "Per il PDF servono i drink preparati e almeno un prodotto completo.",
    needComplete: "Completa o togli i prodotti segnati prima di creare il PDF.",
    title: "Scheda bevanda",
    kitchenTitle: "Scheda per il bar",
    portions: (count) => (count === "1" ? "Dosi per 1 drink" : `Dosi per ${count} drink`),
    columns: {
      name: "Prodotto",
      recipe: "Dose",
      portion: "1 drink",
      waste: "Sfrido",
      pack: "Confezione",
      drinks: "Dosi",
      cost: "Costo",
    },
    noAllergens: "Nessuno segnato: non significa che la bevanda ne sia priva.",
    fileName: (name, bar) => `bevanda-${bar ? "bar-" : ""}${name || "scheda"}.pdf`,
  },

  examples: [
    {
      label: "Cocktail",
      sheet: {
        name: "Gin tonic (esempio)",
        portions: "1",
        price: "8",
        target: "20",
        allergens: [],
        ingredients: [
          { name: "Gin", quantity: "4", unit: "cl", packPrice: "14", packSize: "70", packUnit: "cl" },
          { name: "Acqua tonica", quantity: "15", unit: "cl", packPrice: "1.50", packSize: "1", packUnit: "l" },
          { name: "Limone", quantity: "0.2", unit: "piece", packPrice: "0.30", packSize: "1", packUnit: "piece" },
        ],
      },
    },
    {
      label: "Vino al calice",
      sheet: {
        name: "Calice di rosso (esempio)",
        portions: "1",
        price: "5",
        target: "25",
        allergens: ["sulphites"],
        ingredients: [
          { name: "Vino rosso", quantity: "12.5", unit: "cl", packPrice: "7", packSize: "75", packUnit: "cl", waste: "5" },
        ],
      },
    },
    {
      label: "Birra alla spina",
      sheet: {
        name: "Birra media (esempio)",
        portions: "1",
        price: "5",
        target: "25",
        allergens: ["gluten"],
        ingredients: [
          { name: "Birra in fusto", quantity: "40", unit: "cl", packPrice: "75", packSize: "30", packUnit: "l", waste: "8" },
        ],
      },
    },
    {
      label: "Caffè",
      sheet: {
        name: "Espresso (esempio)",
        portions: "1",
        price: "1.20",
        target: "20",
        allergens: [],
        ingredients: [
          { name: "Caffè in grani", quantity: "7", unit: "g", packPrice: "18", packSize: "1", packUnit: "kg", waste: "3" },
          { name: "Zucchero in bustina", quantity: "1", unit: "piece", packPrice: "12", packSize: "1000", packUnit: "piece" },
        ],
      },
    },
  ],
  exampleNote: food.exampleNote,

  disclaimer:
    "Il calcolo può contenere errori: verifica i risultati importanti. Considera solo i prodotti, non personale, energia, affitto o noleggio delle macchine. Non è una consulenza fiscale o contabile. In Italia è vietato vendere o servire alcolici ai minori di 18 anni (legge 125/2001, art. 14-ter).",

  faq: [
    {
      question: "Che cos'è il beverage cost?",
      answer:
        "È la parte del prezzo di vendita di una bevanda che serve a pagare i prodotti usati, espressa in percentuale. È lo stesso calcolo del food cost, applicato al bar.",
      question2: "Come si calcola?",
      answer2:
        "Si parte dal costo della dose: prezzo della confezione / contenuto × dose. Poi si divide il costo totale per il prezzo di vendita e si moltiplica per 100.\nEsempio: una bottiglia da 70 cl costa 14 €, quindi 4 cl costano 0,80 €. A 8 € di vendita sono il 10%.",
    },
    {
      question: "Che cos'è lo sfrido?",
      answer:
        "È quello che compri ma non vendi: il fondo della bottiglia, la schiuma e gli spurghi della birra, il vino aperto che non si può più servire, gli errori di dosaggio.",
      question2: "Quanto devo scrivere?",
      answer2:
        "Non c'è un valore giusto per tutti. Misuralo per una settimana: confronta le dosi vendute con quelle che la confezione avrebbe dovuto dare. Con lo sfrido, lo strumento ti dice anche quante dosi ricavi davvero da una confezione.",
    },
    {
      question: "Come calcolo una caraffa o un premix?",
      answer:
        "Scrivi le dosi di tutta la preparazione e, in \"Drink preparati\", quanti drink ne ricavi. Il prezzo di vendita resta quello di un drink.",
      question2: "E il ghiaccio?",
      answer2:
        "Se lo compri, aggiungilo come prodotto in kg. Se lo produci tu, il costo di acqua ed energia è tra le spese generali e qui non viene contato.",
    },
    // about the VAT the answer is the same
    food.faq.find(({ question }) => question.includes("IVA")),
    {
      question: "Dove finiscono le mie bevande?",
      answer:
        "Restano nella memoria di questo browser, sul tuo dispositivo, separate dalle schede del food cost. Non vengono inviate a TheFoodIt o ad altri. Chi usa lo stesso browser può vederle.",
      question2: "Come faccio a non perderle?",
      answer2:
        "Apri \"Le tue bevande\" ed esporta un backup, oppure dalle Impostazioni fai un backup unico di tutto.",
    },
  ],
};

export default pick({ it });
