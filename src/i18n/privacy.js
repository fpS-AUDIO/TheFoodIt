import { pick } from "./language";

// Links are written as [text](address). "list" is shown as a bullet list.
// When the site changes the way it handles data, update the text and the date.
const it = {
  title: "Privacy e cookie",
  sections: [
    {
      title: "In breve",
      blocks: [
        {
          list: [
            "Quello che scrivi negli strumenti resta nel tuo browser.",
            "Io non lo ricevo, non lo vedo e non lo vendo.",
            "Non ci sono account, pubblicità, statistiche sulle visite o profilazione.",
          ],
        },
      ],
    },
    {
      title: "Titolare del trattamento",
      blocks: [
        "Il sito è gestito da Alexander Ivanov, titolare del trattamento dei dati descritto in questa pagina. Trovi come scrivermi nella sezione \"Contatti\", più in basso.",
      ],
    },
    {
      title: "Dati salvati nel tuo browser",
      blocks: [
        "Il sito usa la memoria locale del browser (local storage), un piccolo archivio sul tuo dispositivo, solo per far funzionare gli strumenti che scegli di usare:",
        {
          list: [
            "Food cost: le schede che crei (piatto, ingredienti, quantità, scarti, prezzi, IVA, allergeni segnati e procedimento). Si salvano da sole mentre scrivi e puoi eliminarle una per una.",
            "Calcolo calorie: i dati che inserisci (sesso, altezza, peso, età, livello di attività e obiettivo).",
            "Il tema che hai scelto (chiaro o scuro).",
            "Il fatto che hai chiuso l'avviso sulla privacy.",
          ],
        },
        "Ricalcolo porzioni e Convertitore non salvano quello che scrivi. I PDF e i file di backup vengono creati sul tuo dispositivo: decidi tu dove conservarli e a chi darli. Se la memoria locale non è disponibile, i dati restano solo finché non chiudi o ricarichi la pagina.",
        "Questi dati non vengono inviati a me né ad altre aziende. Restano nel tuo browser finché non li cancelli. Chi usa lo stesso dispositivo e lo stesso browser potrebbe vederli.",
      ],
    },
    {
      title: "Hosting e dati tecnici",
      blocks: [
        "Il sito è ospitato da [Netlify](https://www.netlify.com/privacy/). Come ogni servizio di hosting, riceve i dati tecnici necessari per mostrarti le pagine e proteggerle, come indirizzo IP, tipo di browser e orario della richiesta. La base giuridica è il legittimo interesse a offrire un sito funzionante e sicuro. Netlify ha sede negli Stati Uniti, quindi questi dati possono essere trattati fuori dallo Spazio economico europeo. Nella sua pagina sulla privacy trovi i dettagli su tempi di conservazione e garanzie.",
      ],
    },
    {
      title: "Cookie e servizi esterni",
      blocks: [
        {
          list: [
            "Il sito non usa cookie pubblicitari o di tracciamento.",
            "Caratteri e librerie software sono ospitati insieme al sito e non inviano i tuoi dati ad altre aziende.",
            "I collegamenti ad altri siti (per esempio Instagram, Telegram, Discord o Pexels) aprono servizi con regole sulla privacy proprie.",
          ],
        },
      ],
    },
    {
      title: "Se mi scrivi",
      blocks: [
        "Se mi contatti, uso il tuo messaggio e il tuo nome di contatto solo per risponderti. Anche il servizio che scegli per scrivermi tratta i tuoi dati, secondo la propria informativa.",
      ],
    },
    {
      title: "I tuoi diritti",
      blocks: [
        {
          list: [
            "Puoi cancellare in qualsiasi momento tutti i dati salvati dagli strumenti, dalla pagina [Impostazioni](/settings) o dalle impostazioni del browser.",
            "Il GDPR ti permette di chiedere accesso, rettifica, cancellazione, limitazione o portabilità dei tuoi dati personali e di opporti al loro trattamento. I dati inseriti negli strumenti non arrivano a me, quindi non posso vederli né recuperarli.",
            "Puoi presentare un reclamo all'autorità di controllo. In Italia è il [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/).",
          ],
        },
      ],
    },
    {
      title: "Minori",
      blocks: [
        "Il sito non è rivolto ai bambini. Il Calcolo calorie è solo per adulti (18 anni o più).",
      ],
    },
    {
      title: "Uso dell'intelligenza artificiale",
      blocks: [
        "Una parte del codice e dei testi di questo sito è stata creata con l'aiuto di strumenti di AI. I dati che inserisci negli strumenti non vengono inviati a nessun servizio di AI.",
      ],
    },
    {
      title: "Contatti",
      blocks: [
        "Per qualsiasi domanda su questa pagina o sui tuoi dati, scrivimi su [Telegram](https://t.me/MrAlex_OFF) o [Instagram](https://www.instagram.com/mr.alex_i/).",
      ],
    },
    {
      title: "Modifiche a questa pagina",
      blocks: [
        "Se cambia il modo in cui il sito tratta i dati, aggiornerò questa pagina e la data qui sotto.",
        "Ultimo aggiornamento: 30 dicembre 2026",
      ],
    },
  ],
};

export default pick({ it });
