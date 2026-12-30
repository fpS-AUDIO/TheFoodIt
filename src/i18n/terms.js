import { pick } from "./language";
import { contactIt } from "./contacts";

// Links are written as [text](address). "list" is shown as a bullet list.
const it = {
  title: "Note legali e condizioni d'uso",
  sections: [
    {
      title: "In breve",
      blocks: [
        {
          list: [
            "Il sito è un progetto personale in fase di sviluppo, nato per passione e divertimento.",
            "Gli strumenti sono gratuiti, senza registrazione e senza pubblicità.",
            "I risultati sono stime: controllali prima di usarli.",
            "Il sito non sostituisce il commercialista, l'avvocato o chi segue la sicurezza alimentare del tuo locale.",
          ],
        },
      ],
    },
    {
      title: "Chi gestisce il sito",
      blocks: [
        "TheFoodIt è un progetto personale di Alexander Ivanov, nato per passione e divertimento. Oggi il sito non vende prodotti o servizi e non contiene pubblicità.",
        "Il sito è in fase di sviluppo: strumenti, testi e contatti possono cambiare o essere incompleti. Usalo come aiuto e per fare prove, non come unica base per decisioni importanti.",
      ],
    },
    {
      title: "Food cost, beverage cost, prezzi e IVA",
      blocks: [
        "I calcoli dipendono dai dati che inserisci e considerano solo gli ingredienti e i prodotti usati. Non comprendono personale, energia, affitto, imposte e altre spese. Non sono una consulenza fiscale, contabile o finanziaria. Per aliquote IVA e adempimenti rivolgiti al tuo commercialista. I prezzi degli esempi sono indicativi.",
        "Il Beverage cost è uno strumento di calcolo per chi lavora: non promuove il consumo di alcolici. In Italia è vietato vendere o servire alcolici ai minori di 18 anni (legge 125/2001, art. 14-ter).",
      ],
    },
    {
      title: "Preventivi per eventi",
      blocks: [
        "I Preventivi sono una simulazione: aiutano a stimare i conti di un evento e a impaginare una bozza. TheFoodIt non riceve, non vede e non controlla quello che scrivi, non verifica chi sei e non partecipa agli accordi tra te e il cliente.",
        "Se usi questa pagina, sei tu responsabile di:",
        {
          list: [
            "nome, contatti e altri dati del locale: devono essere veri e devi avere il diritto di usarli. Non puoi presentarti come un'altra persona o attività;",
            "prezzi, quantità, costi, margine e IVA: controllali prima di inviare la bozza;",
            "condizioni, acconti, caparre, disdette e penali che scrivi;",
            "informazioni ai clienti, allergeni, permessi e obblighi fiscali della tua attività;",
            "dati personali dei clienti: come li raccogli, li conservi e li cancelli.",
          ],
        },
        "Nei limiti permessi dalla legge, TheFoodIt e il suo autore non rispondono di bozze e offerte fatte con dati falsi, sbagliati o non controllati, di accordi non rispettati, di mancati guadagni o di controversie tra te e il cliente.",
        "Se ricevi una bozza creata con questo sito, l'ha preparata chi usa lo strumento, non TheFoodIt: per verificarla, confermarla o contestarla rivolgiti direttamente al locale.",
        "Il PDF per il cliente è una bozza non vincolante: non è un contratto, una fattura o un documento fiscale. L'accordo va confermato a parte tra locale e cliente. Quello che vi scrivete o concordate può comunque impegnarvi. Le indicazioni su condizioni e norme sono informazioni generali, non una consulenza legale: per clausole e penali rivolgiti a un professionista.",
      ],
    },
    {
      title: "Allergeni e sicurezza alimentare",
      blocks: [
        "Il sito non riconosce gli allergeni dagli ingredienti: nella scheda compaiono solo quelli che segni tu. Se non ne segni nessuno, non significa che il piatto ne sia privo.",
        "La scheda è un promemoria interno. Non sostituisce le informazioni che un'attività deve dare ai clienti, il controllo delle etichette, il piano di autocontrollo HACCP o le regole di igiene. Chi prepara e serve il cibo resta responsabile di queste informazioni. Se hai un'allergia, chiedi sempre al locale e non basarti su una scheda creata qui.",
      ],
    },
    {
      title: "Tagli di carne",
      blocks: [
        "Nomi, posizione e usi dei tagli sono indicativi e cambiano da zona a zona. Le rese sono calcolate solo con i pesi che scrivi tu. Le temperature sono informazioni generali e non sostituiscono il tuo piano HACCP. Le fonti sono indicate nella pagina [Tagli di carne](/tagli-di-carne).",
      ],
    },
    {
      title: "Ricalcolo porzioni",
      blocks: [
        "Le nuove dosi sono una proporzione matematica. Sale, spezie, lieviti, addensanti, liquidi e tempi di cottura possono richiedere una correzione: assaggia e controlla prima di preparare grandi quantità.",
        "Se incolli una ricetta, controlla che ingredienti e dosi siano stati letti bene e usa solo testi che hai il diritto di usare.",
      ],
    },
    {
      title: "Responsabilità",
      blocks: [
        "Curo il sito con attenzione, ma può contenere errori, cambiare o non essere disponibile. Non posso garantire che i risultati siano sempre esatti o adatti al tuo caso.",
        "Nei limiti permessi dalla legge, non rispondo dei danni causati da dati inseriti in modo sbagliato, da risultati usati senza controllarli o dalla perdita delle schede salvate nel tuo browser. Per non perderle, esporta un backup.",
        "Niente in questa pagina esclude o limita la responsabilità per dolo o colpa grave, per danni alla persona o in altri casi in cui la legge non lo permette. Restano validi tutti i diritti che la legge riconosce ai consumatori.",
      ],
    },
    {
      title: "Le tue schede",
      blocks: [
        "Le ricette e i testi che scrivi restano tuoi. Non li ricevo e non li uso. Inserisci solo contenuti che hai il diritto di usare, soprattutto se poi distribuisci i PDF.",
      ],
    },
    {
      title: "Diritti d'autore e licenze",
      blocks: [
        "© Alexander Ivanov, tutti i diritti riservati. Codice, testi, disegni, nome e logo di TheFoodIt non si possono copiare, modificare, distribuire o usare in altri progetti senza il mio permesso scritto. Restano salvi gli usi permessi dalla legge. Puoi usare liberamente gli strumenti del sito e i PDF che crei, anche per lavoro.",
        "Le versioni del codice pubblicate su [GitHub](https://github.com/fpS-AUDIO/TheFoodIt) fino al 30 dicembre 2026 con la licenza Apache 2.0 restano utilizzabili secondo quella licenza.",
        "Il logo è stato ideato da Alexander Ivanov. I disegni della pagina iniziale e dei tagli di carne sono originali: sono stati creati per TheFoodIt con l'aiuto di strumenti di AI. Programmi, icone e caratteri di altri autori mantengono le proprie [licenze](/third-party-licenses.txt). Gli altri nomi e marchi appartengono ai rispettivi proprietari.",
      ],
    },
    {
      title: "Segnalazioni",
      blocks: [
        `Se pensi che un contenuto violi i tuoi diritti, sia sbagliato o sia difficile da usare per motivi di accessibilità, ${contactIt}. Indica la pagina e il motivo: controllerò e, se la segnalazione è fondata, correggerò o toglierò il contenuto.`,
      ],
    },
    {
      title: "Collegamenti ad altri siti",
      blocks: [
        "Alcuni collegamenti portano a siti che non gestisco. Per i loro contenuti e servizi valgono le loro regole.",
      ],
    },
    {
      title: "Uso dell'intelligenza artificiale",
      blocks: [
        "Una parte del codice e dei testi è stata creata con l'aiuto di strumenti di AI. I risultati degli strumenti non sono generati dall'AI: vengono da formule fisse.",
      ],
    },
    {
      title: "Legge applicabile",
      blocks: [
        "Si applica la legge italiana. Se sei un consumatore, restano valide le tutele obbligatorie del Paese in cui vivi e puoi rivolgerti al giudice previsto dalla legge per i consumatori.",
      ],
    },
    {
      title: "Modifiche a questa pagina",
      blocks: [
        "Se il sito cambia, aggiornerò questa pagina e la data qui sotto. Per i dati personali leggi [Privacy e cookie](/privacypolicy).",
        "Ultimo aggiornamento: 30 dicembre 2026",
      ],
    },
  ],
};

export default pick({ it });
