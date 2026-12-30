import { pick } from "./language";
import { contactIt } from "./contacts";

// Links are written as [text](address)
const it = {
  title: "Chi sono",
  sections: [
    {
      title: "Che cos'è TheFoodIt",
      text: [
        "Una piccola raccolta di strumenti gratuiti per chef, cuochi e appassionati di cucina. Ti aiuta con i conti di tutti i giorni: food cost, beverage cost, preventivi, tagli di carne e porzioni.",
      ],
    },
    {
      title: "La mia storia",
      text: [
        "Ciao, sono Alexander Ivanov, chef professionista con più di 10 anni di esperienza in cucina.",
        "Ho iniziato questo progetto in passato, mentre studiavo sviluppo web. Oggi non ricordo molto bene la programmazione, quindi mi faccio aiutare da strumenti di intelligenza artificiale (AI) per scrivere il codice e una parte dei testi del sito. Le idee e le scelte vengono dal mio lavoro in cucina.",
        "Gli strumenti possono contenere errori: controlla sempre i risultati importanti prima di usarli.",
      ],
    },
    {
      title: "Dove voglio arrivare",
      text: [
        "Il sito è ancora in fase di sviluppo: lo porto avanti per passione e divertimento.",
        "Voglio che TheFoodIt resti semplice, utile e rispettoso della tua privacy. Un passo alla volta, vorrei aggiungere funzioni che risolvono problemi reali della cucina. Le tue opinioni mi aiutano a capire che cosa migliorare.",
      ],
    },
    {
      title: "Crediti",
      text: [
        "I disegni della pagina iniziale e dei tagli di carne sono stati creati per TheFoodIt con l'aiuto di strumenti di AI. Il sito usa programmi e caratteri open source: ecco le [licenze di terzi](/third-party-licenses.txt).",
      ],
    },
    {
      title: "Contatti",
      text: [
        `Se hai un consiglio, una domanda o hai trovato un errore, ${contactIt}.`,
        "Per sapere come vengono trattati i tuoi dati, leggi la pagina [Privacy e cookie](/privacypolicy).",
      ],
    },
  ],
};

export default pick({ it });
