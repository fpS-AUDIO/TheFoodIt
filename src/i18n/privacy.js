import { pick } from "./language";
import { contactIt } from "./contacts";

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
            "Non ci sono account, pubblicità, statistiche sulle visite, profilazione o decisioni automatizzate.",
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
            "Beverage cost: le schede delle bevande (nome, prodotti, dosi, prezzo e contenuto delle confezioni, sfrido, prezzi, IVA, allergeni segnati e preparazione). Anche queste si salvano da sole e puoi eliminarle una per una.",
            "Preventivi: evento, ospiti, menu, extra, prezzi, condizioni, nome e contatti del locale e, se li scrivi, nome e contatti del cliente.",
            "Porzioni: la ricetta su cui stai lavorando (nome, ingredienti, dosi, teglie). Si salva da sola e puoi svuotarla quando vuoi.",
            "Le impostazioni: il tema (chiaro o scuro) e i valori abituali (IVA e obiettivi di food cost e beverage cost).",
            "Il fatto che hai chiuso l'avviso sulla privacy.",
          ],
        },
        "Tagli di carne non salva quello che scrivi. Se premi \"Usa in ricetta\", nome del taglio, scarto e prezzo entrano nella scheda del Food cost. I PDF e i file di backup vengono creati sul tuo dispositivo: decidi tu dove conservarli e a chi darli. Se la memoria locale non è disponibile, i dati restano solo finché non chiudi o ricarichi la pagina.",
        "Questa memoria serve solo a darti le funzioni che chiedi. Per questo uso tecnico la legge italiana richiede di informarti, ma non il tuo consenso (art. 122 del Codice privacy).",
        "Il sito non ti chiede dati sulla tua salute. Il vecchio Calcolo calorie è stato eliminato: se l'avevi usato, i dati rimasti in questo browser vengono cancellati da soli alla prima visita.",
        "Questi dati non vengono inviati a me né ad altre aziende. Restano nel tuo browser finché non li cancelli. Chi usa lo stesso dispositivo e lo stesso browser potrebbe vederli.",
      ],
    },
    {
      title: "Se scrivi i dati dei tuoi clienti",
      blocks: [
        "Nei Preventivi puoi scrivere nome e contatti di un cliente. Questi dati restano nel tuo browser: io non li ricevo e non li vedo. Se usi il sito per lavoro, sei tu il titolare del loro trattamento.",
        "Scrivi solo quello che serve, proteggi il dispositivo, i PDF e i backup, ed elimina i preventivi che non usi più. Non scrivere nomi accanto ad allergie, malattie o scelte alimentari: indica solo quante persone sono.",
      ],
    },
    {
      title: "Hosting e dati tecnici",
      blocks: [
        "Il sito è ospitato da [Netlify, Inc.](https://www.netlify.com/privacy/), 101 2nd Street, San Francisco, CA 94105, Stati Uniti. Per mostrarti le pagine e proteggerle, Netlify tratta per mio conto, come responsabile del trattamento, alcuni dati tecnici: indirizzo IP, tipo di browser e dispositivo, pagina richiesta e orario.",
        "La base giuridica è il legittimo interesse a offrire un sito funzionante e sicuro (art. 6, par. 1, lett. f del GDPR). Non uso questi dati per riconoscerti o seguirti. Senza questi dati tecnici il sito non può esserti mostrato.",
        "I dati possono essere trattati negli Stati Uniti. Netlify dichiara di aderire al Data Privacy Framework tra UE e Stati Uniti e usa le clausole contrattuali standard della Commissione europea. Trovi le garanzie nel suo [accordo sul trattamento dei dati](https://www.netlify.com/pdf/netlify-dpa.pdf).",
        "I registri tecnici vengono cancellati secondo i tempi interni di Netlify. I suoi documenti pubblici che ho consultato non indicano una durata precisa. Io non ne tengo copie.",
      ],
    },
    {
      title: "Cookie e servizi esterni",
      blocks: [
        {
          list: [
            "Il sito non usa cookie pubblicitari o di tracciamento.",
            "Caratteri e librerie software sono ospitati insieme al sito e non inviano i tuoi dati ad altre aziende.",
            "I collegamenti ad altri siti (per esempio Instagram, Telegram o GitHub) aprono servizi con regole sulla privacy proprie.",
          ],
        },
      ],
    },
    {
      title: "Se mi scrivi",
      blocks: [
        "Scrivermi è facoltativo. Se lo fai, uso il messaggio e il tuo nome di contatto solo per risponderti. La base giuridica è il legittimo interesse a rispondere a chi mi scrive.",
        "Conservo i messaggi per il tempo necessario a gestire la richiesta, salvo che servano più a lungo per un obbligo di legge o per difendere un diritto. Puoi chiedermi di cancellarli. Non mandarmi dati sulla salute o altri dati delicati. Anche il servizio che scegli per scrivermi tratta i tuoi dati, secondo la propria informativa.",
      ],
    },
    {
      title: "I tuoi diritti",
      blocks: [
        {
          list: [
            "Dalla pagina [Impostazioni](/settings) puoi vedere quante schede sono salvate, esportare un backup e cancellare i dati, in parte o tutti. Puoi farlo anche dalle impostazioni del browser.",
            "Il GDPR ti permette di chiedere accesso, rettifica, cancellazione, limitazione o portabilità dei tuoi dati personali e di opporti al loro trattamento. I dati inseriti negli strumenti non arrivano a me, quindi non posso vederli né recuperarli.",
            "Per i dati trattati in base al legittimo interesse puoi opporti in qualsiasi momento, per motivi legati alla tua situazione.",
            "Per usare questi diritti scrivimi: ti rispondo entro un mese, come prevede il GDPR.",
            "Puoi presentare un reclamo all'autorità di controllo. In Italia è il [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/).",
          ],
        },
      ],
    },
    {
      title: "Minori",
      blocks: [
        "Il sito non è rivolto ai bambini.",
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
        `Per qualsiasi domanda su questa pagina o sui tuoi dati, ${contactIt}.`,
      ],
    },
    {
      title: "Modifiche a questa pagina",
      blocks: [
        "Per le regole d'uso degli strumenti leggi le [Note legali](/terms).",
        "Se cambia il modo in cui il sito tratta i dati, aggiornerò questa pagina e la data qui sotto.",
        "Ultimo aggiornamento: 30 dicembre 2026",
      ],
    },
  ],
};

export default pick({ it });
