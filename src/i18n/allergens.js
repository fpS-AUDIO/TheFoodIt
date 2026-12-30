import { pick } from "./language";

// Short names of the 14 categories of Annex II, Regulation (EU) 1169/2011
const it = {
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
};

export default pick({ it });
