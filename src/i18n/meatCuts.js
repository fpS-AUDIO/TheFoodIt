import { pick } from "./language";
import beef from "./meatCuts/beef.it.json";
import pork from "./meatCuts/pork.it.json";

// The texts of every cut are in the folder "meatCuts", one file per animal.
// Links are written as [text](address)
const it = {
  title: "Tagli di carne",
  intro:
    "Tocca un taglio per vedere dove si trova, quali altri nomi ha e come cucinarlo. Poi calcola la tua resa e portalo nel food cost.",

  animals: {
    beef: { name: "Bovino", cuts: beef },
    pork: { name: "Suino", cuts: pork },
  },
  chooseAnimal: "Scegli l'animale",

  map: {
    title: "La mappa",
    outside: "Esterno",
    inside: "Interno",
    view: "Parte da mostrare",
    insideHint: "Tagli che di lato non si vedono.",
    zoom: "Zoom della mappa",
    zoomIn: "Ingrandisci",
    zoomOut: "Riduci",
    zoomHint:
      "Per ingrandire tieni premuto il cursore e spostalo, oppure usa due dita. Poi trascina la mappa per spostarti.",
    note: "Disegno semplificato: i confini tra i tagli cambiano secondo la zona e il macellaio.",
  },

  list: {
    title: "Tutti i tagli",
    filter: "Cottura",
    all: "Tutte",
    count: (count) => (count === 1 ? "1 taglio" : `${count} tagli`),
  },

  cooking: { quick: "Rapide", roast: "Arrosto", slow: "Lunghe" },

  card: {
    empty: "Scegli un taglio sulla mappa o nell'elenco: la scheda si apre qui.",
    close: "Chiudi la scheda",
    category: (number) => `${number}ª categoria`,
    where: "Dove si trova",
    cooking: "In cucina",
    dishes: "Piatti",
    tenderness: "Tenerezza",
    fat: "Grasso",
    levels: { 1: "bassa", 2: "media", 3: "alta" },
    fatLevels: { 1: "poco", 2: "medio", 3: "molto" },
    names: "Come si chiama",
    aliases: "In Italia",
    aliasesHint:
      "Solo i nomi più diffusi. Lo stesso nome può indicare tagli diversi da una città all'altra: chiedi conferma al macellaio.",
    sameName: "Filetto, ovunque",
    english: "Inglese",
    french: "Francese",
    alternatives: "Alternative da provare",
    alternativesHint:
      "Tagli adatti a cotture simili, che di solito costano meno. Confronta i prezzi del tuo fornitore.",
  },

  yield: {
    title: "Prova di resa",
    hint: "La resa cambia con l'animale, il fornitore e la mano. Pesa il tuo pezzo: questi dati non vengono salvati.",
    bought: "Peso comprato",
    clean: "Peso pulito",
    cooked: "Peso cotto",
    price: "Prezzo d'acquisto",
    wrong: "Controlla i pesi: il pezzo pulito non può pesare più di quello comprato, né quello cotto più di quello pulito.",
    waste: "Scarto di pulizia",
    cookingLoss: "Calo di cottura",
    cleanPrice: "Costo reale pulito",
    cookedPrice: "Costo reale cotto",
    use: "Usa in ricetta",
    useHint: "Aggiunge il taglio alla scheda aperta nel food cost, con scarto e prezzo se li hai scritti.",
  },

  safety: {
    title: "Temperature e sicurezza",
    text: [
      "Per la cottura completa, l'agenzia alimentare britannica (FSA) indica 70 °C al cuore per 2 minuti, oppure 60 °C per 45 minuti, 65 °C per 10 minuti, 75 °C per 30 secondi o 80 °C per 6 secondi. Misura con un termometro a sonda nel punto più spesso.",
    ],
    animals: {
      beef: "Bovino: un pezzo intero ha i batteri soprattutto in superficie. Se è ben rosolato fuori, può restare rosa dentro. Carne macinata, hamburger, polpette e arrotolati vanno invece cotti fino al centro.",
      pork: "Suino: i batteri possono trovarsi anche all'interno della carne. Per questo la FSA indica di cuocerlo fino al centro, anche quando è un pezzo intero. Salumi e stagionature richiedono procedimenti controllati, che questa pagina non spiega.",
    },
    general:
      "Carne cruda o poco cotta comporta sempre un rischio, più alto per bambini, anziani, donne in gravidanza e persone fragili. Nel tuo locale valgono il tuo piano HACCP e le indicazioni della ASL.",
  },

  sources: {
    title: "Da dove vengono le informazioni",
    text: [
      "Testi, indicazioni di cucina, tenerezza, grasso e alternative sono scritti per TheFoodIt e hanno valore generale. I nomi italiani sono una breve scelta di quelli di uso comune, confrontati su più fonti pubbliche.",
      "Nomi inglesi e francesi: standard UNECE per le carni [bovine](https://digitallibrary.un.org/record/527063) e [suine](https://digitallibrary.un.org/record/643295), Nazioni Unite. Le divisioni cambiano da Paese a Paese, quindi la corrispondenza è indicativa.",
      "Temperature: [Food Standards Agency](https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food). Contiene informazioni del settore pubblico britannico, tradotte e riassunte, con licenza [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).",
      "I disegni sono originali, creati con l'aiuto di strumenti di AI. Gli enti citati non hanno approvato né controllato questa pagina.",
    ],
  },

  disclaimer:
    "Nomi, tagli e usi cambiano da zona a zona e possono contenere imprecisioni: per un ordine importante chiedi conferma al tuo macellaio. La pagina non sostituisce le regole di igiene e di etichettatura delle carni.",
};

export default pick({ it });
