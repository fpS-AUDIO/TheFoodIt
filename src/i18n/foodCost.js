import { pick } from "./language";

const it = {
  title: "Calcolo food cost",
  intro:
    "Inserisci gli ingredienti con quantità e prezzo d'acquisto: ottieni il costo di una porzione e la percentuale di food cost. Verifica sempre i risultati prima di usarli per i tuoi prezzi.",

  form: {
    dishName: "Nome piatto:",
    dishPlaceholder: "Spaghetti alla carbonara",
    sellingPrice: "Prezzo di vendita:",
    servingsFor: "Dosi per:",
    servings: "porzioni",
    quantity: "Quantità",
    unit: "Unità",
    ingredient: "Ingrediente",
    price: "Prezzo",
    add: "+ Aggiungi ingrediente",
    remove: "Togli l'ultimo ingrediente",
    submit: "Calcola il food cost",
  },

  errors: {
    dish: "Compila nome del piatto, prezzo di vendita e numero di porzioni.",
    dishNumbers: "Prezzo di vendita e porzioni devono essere maggiori di zero.",
    ingredient: "Compila tutti i campi di ogni ingrediente.",
    ingredientNumbers:
      "Quantità e prezzo di ogni ingrediente devono essere maggiori di zero.",
  },

  results: {
    dish: "Piatto",
    name: "Nome",
    sellingPrice: "Prezzo di vendita",
    ingredients: "Ingredienti (per porzione)",
    at: "a",
    results: "Risultati",
    total: "Costo totale ingredienti",
    foodCost: "Food cost",
    pdf: "Scarica il PDF",
    again: "Nuovo calcolo",
  },

  pdf: {
    footer: "Creato con https://thefoodit.com/ - Stima da verificare prima dell'uso.",
    fileName: "scheda-food-cost.pdf",
  },

  disclaimer:
    "Il calcolo può contenere errori: verifica i risultati importanti. Non è una consulenza fiscale o contabile.",

  faq: [
    {
      question: "Che cos'è il food cost?",
      answer:
        "È la parte del prezzo di vendita di un piatto che serve a pagare gli ingredienti, espressa in percentuale. Ti aiuta a capire quanto dell'incasso va in materie prime e se conviene rivedere il prezzo o le porzioni.",
      question2: "Come si calcola?",
      answer2:
        "Si divide il costo totale degli ingredienti per il prezzo di vendita e si moltiplica per 100.\nFood cost % = (costo ingredienti / prezzo di vendita) × 100.",
    },
    {
      question: "Perché è importante controllarlo?",
      answer:
        "Seguendo il food cost puoi accorgerti degli sprechi, aggiornare i prezzi del menu e trovare un equilibrio tra un prezzo interessante per il cliente e un margine sufficiente per il locale.",
      question2: "Come tenerlo sotto controllo?",
      answer2:
        "1. Aggiorna spesso i calcoli.\n2. Se ti conviene e hai spazio, compra in quantità maggiori.\n3. Forma la squadra a ridurre gli sprechi e a usare tutto l'ingrediente.\n4. Rivedi i prezzi del menu quando cambiano quelli dei fornitori.\n5. Scegli ingredienti di stagione, che spesso costano meno.",
    },
    {
      question: "Come devo considerare l'IVA?",
      answer:
        "L'IVA è l'imposta sul valore aggiunto. L'aliquota cambia in base al prodotto, al servizio e al Paese, quindi quella sugli ingredienti può essere diversa da quella sul piatto venduto.",
      question2: "Inserisco i prezzi con o senza IVA?",
      answer2:
        "Lo strumento non aggiunge e non toglie l'IVA: usa i numeri così come li scrivi. Segui lo stesso criterio per tutti i prezzi, tutti con IVA o tutti senza, altrimenti la percentuale non è confrontabile. Per capire quale criterio è adatto alla tua attività, chiedi al tuo commercialista.",
    },
    {
      question: "Come si usa questo strumento?",
      answer:
        "Inserisci il piatto e gli ingredienti: lo strumento calcola la dose e il costo per porzione, il costo totale e la percentuale di food cost. È una stima, non una consulenza fiscale o contabile.",
      question2: "I passaggi",
      answer2:
        "1. Scrivi il nome del piatto, il prezzo di vendita di una porzione e per quante porzioni sono le dosi.\n2. Per ogni ingrediente inserisci quantità, unità e prezzo d'acquisto al chilo, al litro o al pezzo.\n3. Premi \"Calcola il food cost\".\n4. Controlla i risultati e, se vuoi, scarica il PDF.",
    },
  ],
};

export default pick({ it });
