import { pick } from "./language";

const it = {
  title: "Food cost e scheda tecnica",
  intro:
    "Scrivi ingredienti e prezzi: costo per porzione, food cost e margine si aggiornano subito. Ogni scheda resta salvata nel tuo browser.",

  noName: "Scheda senza nome",
  copyOf: (name) => `${name} (copia)`,

  received: (ingredient, sheet) =>
    `${ingredient} aggiunto a "${sheet}". Ora scrivi la quantità.`,

  archive: {
    title: "Le tue schede",
    empty: "La prima scheda si salva da sola appena inizi a scrivere.",
    new: "Nuova scheda",
    open: "Apri",
    current: "Aperta",
    duplicate: "Duplica",
    delete: "Elimina",
    deleteConfirm: (name) => `Vuoi eliminare "${name}"? L'operazione non si può annullare.`,
    noFoodCost: "food cost da completare",
    foodCost: (value) => `food cost ${value}%`,
    backup: "Backup",
    backupHint:
      "Le schede sono solo in questo browser. Esporta ogni tanto un backup: ti serve se cambi dispositivo o cancelli i dati del browser.",
    export: "Esporta backup",
    import: "Importa backup",
    fileName: (date) => `thefoodit-schede-${date}.json`,
    imported: (count) =>
      count === 1 ? "1 scheda importata." : `${count} schede importate.`,
    nothingNew: "Le schede del backup erano già presenti e aggiornate.",
    wrongFile: "Questo file non è un backup delle schede di TheFoodIt.",
  },

  status: {
    saved: "Salvata in questo browser",
    saving: "Salvataggio in corso...",
    error: "Non salvata",
  },

  dish: {
    title: "Il piatto",
    name: "Nome del piatto",
    namePlaceholder: "Es. Spaghetti alla carbonara",
    portions: "Porzioni della ricetta",
    price: "Prezzo di vendita a porzione",
    vat: "IVA compresa nel prezzo",
    vatHint:
      "Se il prezzo è quello del menu, scrivi l'aliquota IVA: il food cost si calcola sul prezzo senza IVA. Se il prezzo è già senza IVA, lascia vuoto.",
  },

  ingredients: {
    title: "Ingredienti",
    hint: "Scrivi la quantità pulita usata in tutta la ricetta e il prezzo d'acquisto al chilo, al litro o al pezzo. Lo scarto è la parte che butti pulendo l'ingrediente.",
    name: "Ingrediente",
    quantity: "Quantità",
    unit: "Unità",
    price: "Prezzo",
    waste: "Scarto",
    cost: "Costo",
    row: (number) => `Ingrediente ${number}`,
    add: "Aggiungi ingrediente",
    remove: (name) => `Togli ${name}`,
    removed: (name) => `Hai tolto ${name}.`,
    undo: "Annulla",
    toBuy: (dose) => `Da comprare: ${dose}`,
    missing: {
      quantity: "manca la quantità",
      price: "manca il prezzo",
      waste: "lo scarto deve essere sotto 100%",
    },
  },

  details: {
    title: "Allergeni e procedimento",
    optional: "Facoltativo, compare nel PDF",
    allergens: "Allergeni presenti",
    allergensHint:
      "Segnali tu, controllando etichette e schede dei fornitori. È un promemoria per la cucina: non sostituisce le informazioni obbligatorie per i clienti e non considera le contaminazioni.",
    method: "Procedimento",
    methodPlaceholder: "Es. 1. Rosola il guanciale a fuoco dolce...",
  },

  // short names of the 14 categories of Annex II, Regulation (EU) 1169/2011
  allergens: {
    gluten: "Cereali con glutine",
    crustaceans: "Crostacei",
    eggs: "Uova",
    fish: "Pesce",
    peanuts: "Arachidi",
    soy: "Soia",
    milk: "Latte e lattosio",
    nuts: "Frutta a guscio",
    celery: "Sedano",
    mustard: "Senape",
    sesame: "Sesamo",
    sulphites: "Solfiti oltre 10 mg/kg o l",
    lupin: "Lupini",
    molluscs: "Molluschi",
  },

  results: {
    title: "Risultato",
    perPortion: "a porzione",
    empty:
      "Inserisci porzioni, ingredienti e prezzi: il costo compare qui mentre scrivi.",
    example: "Prova con un esempio",
    portionCost: "Costo a porzione",
    totalCost: "Costo della ricetta",
    price: "Prezzo di vendita",
    netPrice: "Prezzo senza IVA",
    foodCost: "Food cost",
    noPrice: "Scrivi il prezzo di vendita per vedere il food cost.",
    noPortions: "Scrivi per quante porzioni è la ricetta.",
    margin: "Restano per personale, spese e utile",
    marginNoVat: "Restano per personale, spese, eventuale IVA e utile",
    marginNegative: "Il prezzo non copre gli ingredienti: mancano",
    within: (target) => `Entro il tuo obiettivo del ${target}%.`,
    over: (points, target) =>
      `${points} punti sopra il tuo obiettivo del ${target}%.`,
    target: "Food cost che vuoi raggiungere",
    targetPrice: "Prezzo per raggiungerlo",
    targetPriceVat: "Prezzo per raggiungerlo, IVA compresa",
    usePrice: "Usa questo prezzo",
    targetHint: "Il 30% è solo un punto di partenza: scegli il valore adatto al tuo locale.",
    shares: "Dove va il costo",
    others: "Altri ingredienti",
    incomplete: (count) =>
      count === 1
        ? "Risultato parziale: 1 ingrediente è da completare."
        : `Risultato parziale: ${count} ingredienti sono da completare.`,
    seeResult: "Vedi il risultato",
  },

  pdf: {
    full: "Scarica la scheda PDF",
    kitchen: "PDF per la cucina, senza costi",
    error: "Non è stato possibile creare il PDF. Riprova.",
    needData: "Per il PDF servono le porzioni e almeno un ingrediente completo.",
    needComplete: "Completa o togli gli ingredienti segnati prima di creare il PDF.",
    characters:
      "Il PDF è pronto, ma alcuni caratteri non latini sono diventati \"?\".",
    title: "Scheda tecnica",
    kitchenTitle: "Scheda per la cucina",
    portions: (count) => `Dosi per ${count} porzioni`,
    date: "Aggiornata il",
    columns: {
      name: "Ingrediente",
      recipe: "Ricetta",
      portion: "1 porzione",
      waste: "Scarto",
      gross: "Da comprare",
      price: "Prezzo",
      cost: "Costo",
    },
    allergens: "Allergeni segnati",
    noAllergens: "Nessuno segnato: non significa che il piatto ne sia privo.",
    allergensNote:
      "Elenco compilato da chi ha creato la scheda. Verificalo con etichette e fornitori.",
    page: (number, total) => `Pagina ${number} di ${total}`,
    footer: "Creata con https://thefoodit.com/ - Stima da verificare prima dell'uso.",
    fileName: (name, kitchen) => `scheda-${kitchen ? "cucina-" : ""}${name || "piatto"}.pdf`,
  },

  example: {
    name: "Spaghetti alla carbonara (esempio)",
    portions: "4",
    price: "13",
    target: "30",
    allergens: ["gluten", "eggs", "milk"],
    ingredients: [
      { name: "Spaghetti", quantity: "400", unit: "g", price: "1.80" },
      { name: "Guanciale", quantity: "160", unit: "g", price: "16.50" },
      { name: "Tuorli", quantity: "8", unit: "piece", price: "0.25" },
      { name: "Pecorino Romano", quantity: "100", unit: "g", price: "19.20" },
      { name: "Pepe nero", quantity: "4", unit: "g", price: "20" },
    ],
  },
  exampleNote: "Esempio con prezzi indicativi: sostituiscili con i tuoi.",

  disclaimer:
    "Il calcolo può contenere errori: verifica i risultati importanti. Considera solo gli ingredienti, non personale, energia o affitto. Non è una consulenza fiscale o contabile.",

  faq: [
    {
      question: "Che cos'è il food cost?",
      answer:
        "È la parte del prezzo di vendita di un piatto che serve a pagare gli ingredienti, espressa in percentuale. Ti aiuta a capire quanto dell'incasso va in materie prime e se conviene rivedere il prezzo o le porzioni.",
      question2: "Come si calcola?",
      answer2:
        "Si divide il costo degli ingredienti di una porzione per il prezzo di vendita e si moltiplica per 100.\nFood cost % = (costo ingredienti / prezzo di vendita) × 100.",
    },
    {
      question: "Che cos'è lo scarto e come lo calcolo?",
      answer:
        "È la parte dell'ingrediente che paghi ma non usi: bucce, ossa, foglie esterne. Se compri 1 kg di carciofi e ne restano 400 g puliti, lo scarto è 60%.",
      question2: "Che cosa cambia nel risultato?",
      answer2:
        "Tu scrivi la quantità pulita e lo strumento calcola quanta ne devi comprare: quantità pulita / (1 - scarto). Per avere 1 kg pulito con il 60% di scarto servono 2,5 kg. Il costo si calcola su questa quantità. Non considera il calo di peso in cottura.",
    },
    {
      question: "Come devo considerare l'IVA?",
      answer:
        "L'IVA è l'imposta sul valore aggiunto. L'aliquota cambia in base al prodotto, al servizio e al Paese, quindi quella sugli ingredienti può essere diversa da quella sul piatto venduto.",
      question2: "Che cosa scrivo?",
      answer2:
        "Se scrivi l'aliquota nel campo \"IVA compresa nel prezzo\", lo strumento la toglie dal prezzo di vendita. In quel caso scrivi senza IVA anche i prezzi degli ingredienti, che lo strumento usa così come sono. Per sapere quali aliquote e quale criterio valgono per la tua attività, chiedi al tuo commercialista.",
    },
    {
      question: "Basta questa scheda per informare i clienti sugli allergeni?",
      answer:
        "No, è un promemoria per la cucina. Il sito non riconosce gli allergeni e non considera le contaminazioni: li segni tu dopo aver controllato etichette e fornitori.",
      question2: "Che cosa chiede la legge italiana?",
      answer2:
        "In breve, nei locali l'informazione va data prima di servire il piatto, su menu, registro, cartello o sistema digitale ben visibile. Se è digitale o data a voce dal personale, deve esserci anche una documentazione scritta facile da consultare (art. 19 del D.Lgs. 231/2017). Per il tuo locale chiedi conferma al consulente HACCP o alla ASL.",
    },
    {
      question: "Dove finiscono le mie schede?",
      answer:
        "Restano nella memoria di questo browser, sul tuo dispositivo. Non vengono inviate a TheFoodIt o ad altri. Chi usa lo stesso browser può vederle.",
      question2: "Come faccio a non perderle?",
      answer2:
        "Se cancelli i dati del browser o cambi dispositivo, le schede non ci sono più. Apri \"Le tue schede\", premi \"Esporta backup\" e conserva il file. Con \"Importa backup\" le ritrovi su un altro dispositivo.",
    },
    {
      question: "Come tengo sotto controllo il food cost?",
      answer:
        "Seguendolo nel tempo puoi accorgerti degli sprechi, aggiornare i prezzi del menu e trovare un equilibrio tra un prezzo interessante per il cliente e un margine sufficiente per il locale.",
      question2: "Qualche consiglio pratico",
      answer2:
        "1. Aggiorna le schede quando cambiano i prezzi dei fornitori.\n2. Pesa davvero scarti e porzioni, almeno una volta.\n3. Parti dagli ingredienti che pesano di più sul costo.\n4. Forma la squadra a rispettare le dosi.\n5. Scegli ingredienti di stagione, che spesso costano meno.",
    },
  ],
};

export default pick({ it });
