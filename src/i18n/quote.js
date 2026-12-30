import food from "./foodCost";
import { pick } from "./language";

// The texts that are the same as the food cost come from there
const it = {
  title: "Preventivi per eventi",
  intro:
    "Matrimoni, compleanni, cene aziendali, gruppi: componi il menu dalle tue schede, aggiungi gli extra e vedi subito prezzo, costi e margine. Per il cliente crei una bozza senza i tuoi costi.",

  noName: "Evento senza nome",
  copyOf: (name) => `${name} (variante)`,

  archive: {
    ...food.archive,
    title: "I tuoi preventivi",
    empty: "Il primo preventivo si salva da solo appena inizi a scrivere.",
    new: "Nuovo preventivo",
    current: "Aperto",
    toComplete: "da completare",
    summary: (guests, total) => `${guests} ospiti, ${total} €`,
    backupHint:
      "I preventivi sono solo in questo browser. Il backup contiene anche i dati dei tuoi clienti: conservalo con cura.",
    fileName: (date) => `thefoodit-preventivi-${date}.json`,
    imported: (count) =>
      count === 1 ? "1 preventivo importato." : `${count} preventivi importati.`,
    nothingNew: "I preventivi del backup erano già presenti e aggiornati.",
    wrongFile: "Questo file non è un backup dei preventivi di TheFoodIt.",
  },
  status: { ...food.status, saved: "Salvato in questo browser", error: "Non salvato" },

  event: {
    title: "L'evento",
    name: "Nome dell'evento",
    namePlaceholder: "Es. Compleanno, Cena aziendale",
    date: "Data",
    time: "Ora",
    place: "Sala o luogo",
    client: "Cliente",
    clientContacts: "Contatti del cliente",
    clientHint: "Facoltativi. Scrivi solo quello che ti serve per il preventivo.",
    business: "Il tuo locale",
    businessContacts: "Contatti del locale",
    businessHint:
      "Servono per il PDF del cliente: nome, indirizzo e telefono, più email e P.IVA se le hai. Il prossimo preventivo li trova già scritti.",
  },

  guests: {
    title: "Gli ospiti",
    adults: "Adulti",
    children: "Bambini",
    childShare: "Quota bambini",
    childHint: "La quota vale per il prezzo e per le quantità: con 50% un bambino paga e mangia la metà.",
    staff: "Pasti per lo staff",
    free: "Gratuità",
    freeHint: "Staff: musicisti, fotografo, autisti. Mangiano ma non pagano. Le gratuità sono adulti già contati sopra.",
    diets: "Esigenze alimentari",
    dietsPlaceholder: "Es. 3 senza glutine, 5 vegetariani",
    dietsHint:
      "Scrivi solo quanti sono, mai i nomi: allergie e malattie sono dati sulla salute. Compare solo nella scheda per cucina e sala.",
  },

  menu: {
    title: "Menu e bevande",
    hint: "Il costo arriva dalle tue schede e si aggiorna con loro. Puoi cambiare il nome: è quello che legge il cliente.",
    addFood: "Dal food cost",
    addDrink: "Dal beverage cost",
    addOther: "Scrivi a mano",
    course: "Portata",
    name: "Nome",
    quantity: "A persona",
    cost: "Costo a porzione",
    row: (number) => `Voce ${number}`,
    fromSheet: "dalla scheda",
    deleted: "La scheda non c'è più: resta l'ultimo costo.",
    courses: {
      aperitif: "Aperitivo",
      starter: "Antipasti",
      first: "Primi",
      main: "Secondi",
      side: "Contorni",
      dessert: "Dolci",
      drinks: "Bevande",
      other: "Altro",
    },
    missing: "Manca il costo o la quantità",
  },

  extras: {
    title: "Extra e servizio",
    hint: "Personale, sala, attrezzature, torta, musica. Senza prezzo al cliente, l'extra è compreso nel prezzo a persona.",
    name: "Voce",
    quantity: "Quantità",
    quantityHint: "Per il personale scrivi le ore totali.",
    cost: "Quanto ti costa",
    price: "Prezzo al cliente",
    vat: "IVA",
    perGuest: "Per ogni ospite",
    isShown: "Il cliente lo vede",
    add: "Aggiungi extra",
    row: (number) => `Extra ${number}`,
    missing: "Scrivi il nome e almeno il costo o il prezzo",
  },

  remove: food.ingredients.remove,
  removed: food.ingredients.removed,
  undo: food.ingredients.undo,

  terms: {
    title: "Prezzo e condizioni",
    price: "Prezzo per adulto",
    vat: "IVA compresa nel prezzo",
    vatHint:
      "Scrivi 0 se non la applichi. Ai privati il prezzo va sempre indicato con l'IVA. Per l'aliquota chiedi al tuo commercialista.",
    expires: "Prezzi indicativi fino al",
    deposit: "Anticipo previsto",
    minimum: "Numero minimo di ospiti",
    confirmBy: "Numero ospiti da confermare entro il",
    payment: "Come si paga",
    paymentPlaceholder: "Es. bonifico alla conferma, saldo il giorno dell'evento",
    text: "Altre condizioni",
    placeholder: "Es. cosa succede in caso di disdetta, orario di chiusura, costo delle ore extra...",
    hint: "Il PDF è una bozza non vincolante: l'accordo si conferma a parte, con un documento tuo. Acconto e caparra hanno effetti diversi: scrivi quale dei due chiedi. Per disdette e penali fatti aiutare da un professionista: il sito riporta solo quello che scrivi tu.",
  },

  results: {
    title: "Il tuo conto",
    private: "Simulazione basata sui dati che inserisci. La vedi solo tu.",
    empty: "Scrivi gli ospiti e aggiungi almeno una voce con il suo costo: il conto compare qui.",
    example: "Prova con un esempio",
    total: "Totale per il cliente",
    net: "Totale senza IVA",
    foodCost: "Costo di cibo e bevande",
    extrasCost: "Costo degli extra",
    costPerPaying: "Costo per ospite pagante",
    margin: "Margine",
    loss: "In perdita",
    noPrice: "Scrivi il prezzo per adulto per vedere il margine.",
    marginNote: "Prima di affitto, energia e tasse.",
    minimum: "Sotto questo prezzo ci perdi",
    target: "Margine che vuoi",
    suggested: "Prezzo per raggiungerlo",
    use: "Usa questo prezzo",
    targetHint: "Il 30% è solo un punto di partenza. Se hai scritto tutto il personale negli extra, il margine è più vicino al vero.",
    compare: "Se cambia il numero di adulti",
    compareAdults: "Adulti",
    compareMargin: "Margine",
    compareMinimum: "Prezzo minimo",
    compareHint: "Con il prezzo che hai scritto. Extra fissi, bambini e staff restano uguali.",
    incomplete: (count) =>
      count === 1 ? "Conto parziale: 1 voce è da completare." : `Conto parziale: ${count} voci sono da completare.`,
    seeResult: "Vedi il conto",
  },

  pdf: {
    client: "Bozza per il cliente",
    staff: "Scheda per cucina e sala",
    // links are written as [text](address)
    responsibility:
      "Il PDF è una bozza non vincolante. Creandolo confermi di aver controllato dati, prezzi e IVA e di poter usare il nome del locale. TheFoodIt non verifica la bozza e non partecipa agli accordi con il cliente. [Note legali](/terms)",
    error: food.pdf.error,
    characters: food.pdf.characters,
    needGuests: "Scrivi quanti adulti ci sono.",
    needBusiness:
      "Scrivi nome e contatti del tuo locale: il cliente deve sapere chi gli manda la bozza.",
    needPrice: "Scrivi il prezzo per adulto.",
    needVat: "Scrivi l'IVA, oppure 0 se non la applichi: nel preventivo deve essere chiara.",
    needComplete: "Completa o togli le voci segnate prima di creare il PDF.",
    clientKind: "Bozza di preventivo",
    draftNotice:
      "Stima indicativa, non vincolante. Prezzi, disponibilità e condizioni sono da confermare con il locale. Questo documento non è un contratto e non va firmato.",
    staffKind: "Scheda per cucina e sala",
    guests: (count) => (count === 1 ? "1 ospite" : `${count} ospiti`),
    from: "Preparata da",
    to: "Per",
    menu: "Menu",
    included: "Compreso nel prezzo",
    prices: "Prezzi",
    columns: { name: "Voce", quantity: "Quantità", price: "Prezzo", total: "Totale" },
    lines: { adults: "Adulti", children: "Bambini", free: "Gratuità" },
    total: "Totale",
    conditions: "Condizioni indicative",
    withVat: "I prezzi comprendono l'IVA.",
    finalPrice: "Ai prezzi indicati non si aggiunge l'IVA.",
    payment: (value) => `Pagamento previsto: ${value.replace(/\.$/, "")}.`,
    expires: (date) => `Prezzi indicativi fino al ${date}, salvo conferma del locale.`,
    deposit: (share, amount) => `Anticipo previsto alla conferma: ${share}%, pari a ${amount} €.`,
    minimum: (count) => `Numero minimo di ospiti previsto: ${count}.`,
    confirmBy: (date) => `Numero degli ospiti da comunicare entro il ${date}.`,
    allergens:
      "Allergie e intolleranze: chiedete al locale le informazioni sugli allergeni prima della conferma.",
    clientFooter:
      "Bozza non vincolante, non è un documento fiscale. Preparata dal locale, non verificata da thefoodit.com",
    people: "Ospiti",
    peopleText: ({ adults, children, staff }) =>
      [`Adulti: ${adults}`, children && `bambini: ${children}`, staff && `staff: ${staff}`]
        .filter(Boolean)
        .join(", "),
    diets: "Esigenze alimentari",
    noDiets: "Nessuna segnata: non significa che non ce ne siano. Chiedi conferma al cliente.",
    portions: "Porzioni da preparare",
    portionsColumns: { course: "Portata", name: "Voce", portions: "Porzioni" },
    shopping: "Quantità da comprare",
    shoppingColumns: { name: "Prodotto", amount: "Quantità" },
    shoppingNote:
      "Solo per le voci collegate a una scheda completa. Scarti e sfridi compresi: aggiungi il tuo margine di sicurezza.",
    staffFooter: "Uso interno - Creata con https://thefoodit.com/ - Quantità da verificare.",
    page: food.pdf.page,
    fileName: (name, staff) => `${staff ? "scheda-evento" : "bozza-preventivo"}-${name || "evento"}.pdf`,
  },

  example: {
    name: "Cena aziendale (esempio)",
    adults: "50",
    staff: "2",
    price: "45",
    vat: "10",
    target: "30",
    deposit: "30",
    menu: [
      { course: "aperitif", name: "Aperitivo di benvenuto", cost: "2.50", quantity: "1" },
      { course: "starter", name: "Tagliere di salumi e formaggi", cost: "3.80", quantity: "1" },
      { course: "first", name: "Lasagne alla bolognese", cost: "2.20", quantity: "1" },
      { course: "main", name: "Arrosto con patate", cost: "4.10", quantity: "1" },
      { course: "dessert", name: "Tiramisù", cost: "1.40", quantity: "1" },
      { course: "drinks", name: "Acqua, vino e caffè", cost: "3.60", quantity: "1" },
    ],
    extras: [
      { name: "Servizio di sala", quantity: "24", cost: "15", isShown: false },
      { name: "Allestimento dei tavoli", quantity: "1", cost: "80" },
      { name: "Musica dal vivo", quantity: "1", cost: "250", price: "350", vat: "22" },
    ],
  },
  exampleNote: "Esempio con prezzi indicativi: sostituiscili con i tuoi.",

  disclaimer:
    "Il conto è una simulazione e può contenere errori: controlla importi e condizioni prima di inviare la bozza. Nei limiti permessi dalla legge, TheFoodIt non risponde di bozze e offerte fatte con dati falsi, sbagliati o non controllati, né degli accordi tra te e il cliente. Non è una consulenza fiscale o legale e il PDF non è una fattura. Se scrivi i dati di un cliente, sei tu a doverli trattare secondo le regole sulla privacy: usa solo quelli necessari ed eliminali quando non servono più.",

  faq: [
    {
      question: "Il cliente vede i miei costi?",
      answer:
        "No. La bozza per il cliente contiene solo menu, extra visibili, prezzi e condizioni. Costi, margine e prezzo minimo restano in questa pagina.",
      question2: "E gli extra senza prezzo?",
      answer2:
        "Sono compresi nel prezzo a persona. Nel PDF compaiono come \"Compreso nel prezzo\" solo se è segnato \"Il cliente lo vede\".",
    },
    {
      question: "Come faccio due o tre proposte?",
      answer:
        "Completa la prima, poi apri \"I tuoi preventivi\" e premi \"Duplica\": ottieni una variante da cambiare, per esempio con un menu più ricco.",
      question2: "Se cambio una scheda del food cost, cambia anche il preventivo?",
      answer2:
        "Sì, il costo segue la scheda e il margine si aggiorna. Il prezzo per il cliente non cambia mai da solo. Se elimini la scheda resta l'ultimo costo.",
    },
    {
      question: "Come calcolo il personale?",
      answer:
        "Aggiungi un extra, scrivi in quantità le ore totali e nel costo quanto ti costa un'ora, contributi compresi. Esempio: 4 camerieri per 6 ore sono 24.",
      question2: "Perché con meno ospiti il margine scende?",
      answer2:
        "Personale, sala e musica costano uguale anche se vengono in meno, quindi pesano di più su ogni ospite. Per questo conviene chiedere un numero minimo garantito.",
    },
    {
      question: "Perché il PDF è solo una bozza?",
      answer:
        "Serve a parlare con il cliente di menu e prezzi senza prendere impegni. Per questo dice che è una stima non vincolante e non ha la riga per la firma.",
      question2: "Come confermo l'evento?",
      answer2:
        "Con un documento tuo, che contiene i dati definitivi e le condizioni preparate con un professionista. Attenzione ai messaggi: anche un accordo per email può impegnarti, qualunque cosa dica la bozza.",
    },
    {
      question: "Che cosa conviene scrivere nelle condizioni?",
      answer:
        "Controlla questi punti:\n1. Come e quando si paga.\n2. Se la somma richiesta è un acconto o una caparra.\n3. Che cosa succede se il cliente disdice o cambia data, e che cosa succede se devi annullare tu.\n4. Entro quando si può cambiare il numero degli ospiti.\n5. A che ora finisce il servizio e quanto costano le ore in più.\n6. Chi risponde di danni, oggetti lasciati e fornitori portati dal cliente.\n7. Se c'è musica, chi si occupa di SIAE e permessi.",
      question2: "Che cosa dice la legge?",
      answer2:
        "In breve, per i clienti privati: prima di impegnarsi devono conoscere nome, indirizzo e telefono di chi vende, che cosa comprende il servizio, il prezzo totale con le imposte e come si paga (Codice del consumo, art. 48). Il contratto si conclude quando chi ha fatto l'offerta viene a sapere che è stata accettata (Codice civile, art. 1326). Alcune condizioni a tuo favore, come i limiti di responsabilità, valgono solo se approvate in modo specifico per iscritto (art. 1341). Non è una consulenza: fai preparare un modello di condizioni a un professionista e riusalo.",
    },
    {
      question: "Il cliente può ripensarci dopo la conferma?",
      answer:
        "Dipende da che cosa avete scritto. Per i contratti fatti a distanza o fuori dal locale, il diritto di ripensamento dei consumatori non vale per i servizi di catering e del tempo libero con una data precisa (Codice del consumo, art. 59, lettera n).",
      question2: "E se il cliente è un'azienda?",
      answer2:
        "Le tutele dei consumatori non si applicano allo stesso modo: contano ancora di più le condizioni scritte. In caso di dubbio chiedi a un professionista prima di firmare.",
    },
    {
      question: "Dove finiscono i dati dei miei clienti?",
      answer:
        "Restano nella memoria di questo browser. Non vengono inviati a TheFoodIt o ad altri, ma chi usa lo stesso browser può vederli.",
      question2: "Che cosa devo fare io?",
      answer2:
        "Scrivi solo i dati che ti servono, proteggi il dispositivo e i backup, ed elimina i preventivi vecchi. Non scrivere mai chi ha un'allergia o una malattia: basta il numero.",
    },
  ],
};

export default pick({ it });
