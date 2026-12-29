import { pick } from "./language";

const it = {
  title: "Calcolo calorie giornaliere",
  intro:
    "Stima il tuo indice di massa corporea (BMI), il metabolismo basale (BMR), il fabbisogno calorico giornaliero (TDEE) e una possibile ripartizione dei macronutrienti. Solo per adulti: sono stime generali, non un consiglio medico.",

  nav: {
    label: "Sezioni del calcolo calorie",
    stats: "Risultati",
    calculator: "Calcolo",
  },

  // the codes on the left are saved in the browser: translate only the names
  genders: { male: "Uomo", female: "Donna" },
  goals: {
    weight: "Perdere peso",
    muscle: "Aumentare la massa muscolare",
    maintenance: "Mantenere il peso",
  },
  activity: {
    1.2: "Sedentario (poco o nessun esercizio)",
    1.375: "Leggermente attivo (esercizio leggero 1-3 giorni a settimana)",
    1.55: "Moderatamente attivo (esercizio moderato 3-5 giorni a settimana)",
    1.725: "Molto attivo (esercizio intenso 6-7 giorni a settimana)",
    1.9: "Estremamente attivo (esercizio molto intenso e lavoro fisico)",
  },

  form: {
    title: "I tuoi dati",
    subtitle: "Restano nel tuo browser: non vengono inviati a nessuno.",
    gender: "Sesso",
    height: "Altezza",
    weight: "Peso",
    age: "Età",
    years: "anni",
    activity: "Livello di attività fisica",
    goal: "Obiettivo",
    choose: "Scegli un'opzione",
    notFor:
      "Non usare questo strumento in gravidanza o allattamento, se hai o pensi di avere un disturbo alimentare, o se hai una malattia che influisce su peso o alimentazione. Chiedi a un medico.",
    submit: "Calcola",
  },

  errors: {
    zero: "Inserisci valori maggiori di zero.",
    adult: "Questo strumento è solo per adulti (18 anni o più).",
    realistic: "Inserisci valori realistici per peso, altezza ed età.",
  },

  results: {
    empty: "Per vedere i risultati compila prima il modulo nella sezione Calcolo.",
    personal: "I tuoi dati",
    multiplier: "Moltiplicatore attività",
    goal: "Obiettivo",
    weightNotice:
      "Per l'obiettivo \"Perdere peso\" lo strumento toglie fino a 500 kcal al giorno, senza scendere sotto il metabolismo basale stimato. È un calcolo generale, non una dieta: prima di ridurre le calorie parla con un medico o un dietista.",
    underweightNotice:
      "Il BMI stimato è sotto 18,5, cioè nella fascia del sottopeso. Per questo lo strumento non calcola una riduzione delle calorie. Parla con un medico prima di cambiare alimentazione.",
    kcal: "Stima delle calorie",
    bmi: "Indice di massa corporea (BMI)",
    bmr: "Metabolismo basale (BMR)",
    tdee: "Fabbisogno giornaliero (TDEE)",
    goalKcal: "Stima per il tuo obiettivo",
    macros: "Macronutrienti al giorno",
    carbs: "Carboidrati",
    proteins: "Proteine",
    fats: "Grassi",
    pdf: "Scarica il PDF",
    delete: "Cancella questi dati",
    deleteConfirm: "Vuoi cancellare i dati del calcolo calorie da questo browser?",
  },

  pdf: {
    footer: "Creato con https://thefoodit.com/ - Stime generali, non un consiglio medico.",
    fileName: "stima-calorie.pdf",
  },

  disclaimer:
    "I valori di BMI, BMR e TDEE e la ripartizione di carboidrati, proteine e grassi sono stime generali, non un consiglio medico né una dieta, e non servono a diagnosticare o curare malattie. Ogni persona è diversa e i risultati non sono garantiti. Prima di cambiare alimentazione, soprattutto per perdere peso, parla con un medico o un dietista.",

  faq: [
    {
      question: "Che cos'è il BMI?",
      answer:
        "Il BMI, o indice di massa corporea (IMC), mette in rapporto peso e altezza. È un'indicazione veloce usata per riconoscere sottopeso, sovrappeso e obesità, ma non misura direttamente il grasso corporeo.\nSotto 16: grave magrezza\nDa 16 a 18,5: sottopeso\nDa 18,5 a 25: normopeso\nDa 25 a 30: sovrappeso\nDa 30 a 35: obesità di classe I\nDa 35 a 40: obesità di classe II\nDa 40 in su: obesità di classe III",
      question2: "Come si calcola?",
      answer2: "Si divide il peso in chili per l'altezza in metri al quadrato.",
    },
    {
      question: "Che cos'è il BMR?",
      answer:
        "Il BMR, o metabolismo basale, è l'energia che il corpo consuma a riposo per le funzioni vitali: respirazione, circolazione, rinnovo delle cellule. Di solito è la parte più grande delle calorie consumate in un giorno.",
      question2: "Come si calcola?",
      answer2:
        "Qui usiamo la formula di Mifflin-St Jeor:\nUomini: (10 × peso in kg) + (6,25 × altezza in cm) - (5 × età) + 5\nDonne: (10 × peso in kg) + (6,25 × altezza in cm) - (5 × età) - 161",
    },
    {
      question: "Che cos'è il TEF?",
      answer:
        "Il TEF, o effetto termico del cibo, è l'energia che il corpo spende per digerire, assorbire e utilizzare i nutrienti. Le proteine hanno l'effetto più alto, seguite da carboidrati e grassi.",
      question2: "Come si stima?",
      answer2:
        "Si usa una percentuale delle calorie assunte. Valori indicativi:\nProteine: 20-30%\nCarboidrati: 5-10%\nGrassi: 0-3%\nQuesto strumento non lo aggiunge a parte: è già compreso nel fabbisogno giornaliero (TDEE).",
    },
    {
      question: "Che cos'è il TDEE?",
      answer:
        "Il TDEE è la stima di tutte le calorie che consumi in un giorno: metabolismo basale, movimento e digestione. Serve come punto di partenza per capire quanta energia ti occorre.",
      question2: "Come si calcola?",
      answer2:
        "TDEE = BMR × moltiplicatore di attività:\nSedentario: 1,2\nLeggermente attivo: 1,375\nModeratamente attivo: 1,55\nMolto attivo: 1,725\nEstremamente attivo: 1,9",
    },
    {
      question: "Come vengono divisi i macronutrienti?",
      answer:
        "I macronutrienti sono carboidrati, proteine e grassi. Lo strumento divide le calorie stimate tra i tre, in base all'obiettivo che scegli.",
      question2: "Quali percentuali usa lo strumento?",
      answer2:
        "Perdere peso: 40% carboidrati, 35% proteine, 25% grassi\nAumentare la massa muscolare: 50% carboidrati, 30% proteine, 20% grassi\nMantenere il peso: 50% carboidrati, 20% proteine, 30% grassi\nSono indicazioni generali: le esigenze cambiano da persona a persona.",
    },
  ],
};

export default pick({ it });
