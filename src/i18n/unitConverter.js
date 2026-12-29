import { pick } from "./language";

const it = {
  title: "Convertitore di misure da cucina",
  intro:
    "Converti once, libbre, cup, cucchiai e gradi del forno nelle misure che usi ogni giorno. Cup, cucchiai, pinte e galloni sono quelli americani (US). I risultati sono arrotondati: ricontrolla le quantità importanti.",

  value: "Valore da convertire",
  placeholder: "es. 4",
  from: "Unità di partenza",
  to: "Converti in",
  choose: "Scegli",
  submit: "Converti",
  result: "Risultato",

  errors: {
    empty: "Inserisci il valore e scegli le due unità.",
    number: "Inserisci un numero valido.",
    positive: "Inserisci un valore maggiore di zero.",
    impossible: "Non è possibile convertire tra queste due unità.",
  },

  // code used by the calculation: [name in the menu, symbol in the result]
  units: {
    ml: ["millilitri (ml)", "ml"],
    cl: ["centilitri (cl)", "cl"],
    dl: ["decilitri (dl)", "dl"],
    l: ["litri (l)", "l"],
    g: ["grammi (g)", "g"],
    kg: ["chilogrammi (kg)", "kg"],
    C: ["gradi Celsius (°C)", "°C"],
    F: ["gradi Fahrenheit (°F)", "°F"],
    tsp: ["cucchiaini US (tsp)", "tsp"],
    Tbs: ["cucchiai US (tbsp)", "tbsp"],
    "fl-oz": ["once liquide US (fl oz)", "fl oz"],
    cup: ["cup US (cup)", "cup"],
    pnt: ["pinte US (pt)", "pt"],
    qt: ["quarti US (qt)", "qt"],
    gal: ["galloni US (gal)", "gal"],
    oz: ["once di peso (oz)", "oz"],
    lb: ["libbre (lb)", "lb"],
  },
};

export default pick({ it });
