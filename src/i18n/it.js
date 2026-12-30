// Italian texts of the shared parts of the site and of the homepage.
// The texts of every tool are in the other files of this folder.
const it = {
  lang: "it",
  locale: "it-IT",
  decimalSeparator: ",",

  nav: {
    label: "Menu principale",
    skip: "Vai al contenuto",
    open: "Apri il menu",
    close: "Chiudi il menu",
    logo: "TheFoodIt, pagina iniziale",
    foodCost: "Food cost",
    meatCuts: "Tagli di carne",
    scaler: "Porzioni",
    kcal: "Calorie",
    about: "Chi sono",
    settings: "Impostazioni",
  },

  notice: {
    label: "Avviso sulla privacy",
    text: "TheFoodIt salva impostazioni e calcoli solo in questo browser, per far funzionare gli strumenti. Nessun cookie pubblicitario o di tracciamento.",
    link: "Leggi la privacy",
    close: "Ho capito",
  },

  footer: {
    tools: "Strumenti",
    site: "Il sito",
    privacy: "Privacy e cookie",
    terms: "Note legali",
    licenses: "Licenze di terzi",
    disclaimer:
      "I risultati sono stime: verificali prima di usarli per prezzi, ordini o ricette. Non sono una consulenza fiscale, medica o nutrizionale e non sostituiscono le regole su allergeni e igiene alimentare.",
    by: "Creato da",
    rights: "Tutti i diritti riservati.",
  },

  notFound: {
    title: "Questa pagina non c'è",
    text: "Forse il collegamento è vecchio o l'indirizzo contiene un errore.",
    button: "Torna alla pagina iniziale",
  },

  back: "Indietro",

  settings: {
    title: "Impostazioni",
    dark: "Tema scuro",
    deleteLabel: "Cancella tutti i dati salvati in questo browser",
    deleteButton: "Cancella",
    deleteConfirm:
      "Vuoi cancellare tutti i dati e le preferenze salvati? L'operazione non si può annullare.",
  },

  errors: {
    storage: "Non è stato possibile salvare i dati in questo browser.",
    storageFull: "La memoria del browser è piena: i dati non sono stati salvati.",
    storageRead: "Non è stato possibile leggere i dati salvati in questo browser.",
    storageDelete: "Non è stato possibile cancellare i dati salvati.",
  },

  home: {
    title: "Quanto ti costa davvero quel piatto?",
    intro:
      "Calcola il food cost e ricalcola le porzioni con strumenti gratuiti, pensati da uno chef professionista per chi lavora in cucina o ama la cucina tecnica.",
    cta: "Calcola il food cost",
    ctaSecondary: "Guarda tutti gli strumenti",
    facts: "Gratis e senza registrazione. I tuoi dati restano nel tuo browser.",

    sheet: {
      name: "Spaghetti alla carbonara",
      portion: "1 porzione",
      ingredient: "Ingrediente",
      dose: "Dose",
      cost: "Costo",
      total: "Ingredienti",
      price: "Prezzo di vendita",
      result: "Food cost",
      rest: "Restano per personale, spese, IVA e utile",
      note: "Esempio con prezzi indicativi. Muovi il prezzo e guarda cosa cambia.",
      rows: [
        { name: "Spaghetti", dose: "100 g", cost: 0.18 },
        { name: "Guanciale", dose: "40 g", cost: 0.66 },
        { name: "Tuorli", dose: "2 pz", cost: 0.5 },
        { name: "Pecorino Romano", dose: "25 g", cost: 0.48 },
        { name: "Pepe nero", dose: "1 g", cost: 0.02 },
      ],
    },

    main: {
      title: "Food Cost & Schede Tecniche",
      intro:
        "Lo strumento principale di TheFoodIt. Parti dalla ricetta che usi in cucina e ottieni il costo di una porzione, ingrediente per ingrediente.",
      steps: [
        {
          title: "Inserisci il piatto",
          text: "Nome, prezzo di vendita e numero di porzioni della ricetta.",
        },
        {
          title: "Aggiungi gli ingredienti",
          text: "Quantità, prezzo d'acquisto e scarto. Il risultato si aggiorna mentre scrivi, con 12,50 o 12.50.",
        },
        {
          title: "Scarica la scheda in PDF",
          text: "Dosi, scarti, costi, allergeni segnati e procedimento. C'è anche una copia per la cucina, senza costi.",
        },
      ],
      cta: "Crea la tua scheda",
      note: "Le schede restano nel tuo browser e puoi esportarle in un backup. Le foto non sono ancora disponibili.",
    },

    tools: {
      title: "Altri strumenti gratuiti",
      intro: "Per i conti di tutti i giorni, dal telefono in cucina o dal PC in ufficio.",
      items: [
        {
          to: "/tagli-di-carne",
          title: "Tagli di carne",
          text: "Le mappe di bovino e suino da toccare: posizione, altri nomi, cotture, alternative e prova di resa collegata al food cost.",
          from: "Coppa, al Sud",
          result: "Capocollo",
          cta: "Apri le mappe",
        },
        {
          to: "/recipescaler",
          title: "Ricalcolo porzioni",
          text: "Porta una ricetta al numero di coperti che ti serve. Tutte le dosi si aggiornano in proporzione.",
          from: "4 porzioni",
          result: "26 porzioni",
          cta: "Ricalcola una ricetta",
        },
        {
          to: "/kcalcalculator/calculator",
          title: "Calcolo calorie",
          text: "Stima del fabbisogno giornaliero e dei macronutrienti. Solo per adulti: non è un consiglio medico.",
          from: "Età, peso, attività",
          result: "kcal al giorno",
          cta: "Stima le calorie",
        },
      ],
    },

    story: {
      title: "Creato da uno chef professionista",
      text: [
        "Sono Alexander Ivanov, chef professionista con più di 10 anni di esperienza in cucina. Ho iniziato TheFoodIt mentre studiavo sviluppo web e oggi lo porto avanti un passo alla volta.",
        "Oggi il codice e una parte dei testi nascono con l'aiuto dell'intelligenza artificiale. Le idee e le scelte vengono dal lavoro ai fornelli.",
      ],
      cta: "La mia storia",
    },
  },
};

export default it;
