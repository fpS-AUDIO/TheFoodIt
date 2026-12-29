import { pick } from "./language";

// Links are written as [text](address)
const it = {
  title: "Chi sono",
  sections: [
    {
      title: "Che cos'è TheFoodIt",
      text: [
        "Una piccola raccolta di strumenti gratuiti per chef, cuochi e appassionati di cucina. Ti aiuta con i conti di tutti i giorni: food cost, porzioni, conversioni e stima delle calorie.",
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
        "Voglio che TheFoodIt resti semplice, utile e rispettoso della tua privacy. Un passo alla volta, vorrei aggiungere funzioni che risolvono problemi reali della cucina. Le tue opinioni mi aiutano a capire che cosa migliorare.",
      ],
    },
    {
      title: "Crediti",
      text: [
        "Il video della pagina iniziale è di [cottonbro studio](https://www.pexels.com/@cottonbro) e viene da [Pexels](https://www.pexels.com/video/a-serving-of-cooked-soybean-pod-in-a-bowl-3298718/). È stato ridimensionato e compresso. Il sito usa anche programmi e caratteri open source: ecco le [licenze di terzi](/third-party-licenses.txt).",
      ],
    },
    {
      title: "Contatti",
      text: [
        "Hai un consiglio, una domanda o hai trovato un errore? Scrivimi su [Instagram](https://www.instagram.com/mr.alex_i/), [Telegram](https://t.me/MrAlex_OFF) o [Discord](https://discordapp.com/users/SAUDIO#5715).",
        "Per sapere come vengono trattati i tuoi dati, leggi la pagina [Privacy e cookie](/privacypolicy).",
      ],
    },
  ],
};

export default pick({ it });
