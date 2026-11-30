# Mettere online la pagina e collegarla a LinkedIn

Indirizzo finale: **https://joseddas5-dot.github.io/**

Il deposito su GitHub e' gia' creato e si chiama `joseddas5-dot.github.io`.
Ora mancano tre cose, tutte dal telefono o dal computer, senza installare niente.

## 1. Caricare i file

1. Apri https://github.com/joseddas5-dot/joseddas5-dot.github.io
2. **Add file** -> **Upload files**
3. Trascina (o scegli) questi quattro file: `index.html`, `anteprima.png`, `robots.txt`, `README.md`
4. In fondo, **Commit changes**

## 2. Rendere pubblico il deposito

1. Nello stesso deposito, **Settings**
2. Scorri fino in fondo, **Danger Zone**
3. **Change repository visibility** -> **Make public** -> conferma

Finche' resta privato la pagina non e' visibile a nessuno: questo passaggio e' obbligatorio.

## 3. Accendere le GitHub Pages

1. **Settings** -> voce **Pages** nel menu di sinistra
2. *Source*: **Deploy from a branch**
3. *Branch*: **main**, cartella **/ (root)** -> **Save**
4. Dopo due o tre minuti la pagina risponde su https://joseddas5-dot.github.io/

Per verificare che l'anteprima funzioni, incolla l'indirizzo su
https://www.linkedin.com/post-inspector/ e premi *Inspect*: deve uscire il tuo
nome, la riga "System Engineer" e l'immagine.

---

# Dove mettere il collegamento su LinkedIn

| Posto | Come si fa | Perche' conviene |
|---|---|---|
| **Informazioni di contatto -> Sito web** | Modifica il profilo, icona della matita in alto, *Modifica informazioni di contatto*, *Aggiungi sito web*. Tipo: *Altro*. Etichetta: `Profilo e servizi` | E' il collegamento che vede chiunque apra il tuo profilo, anche senza essere un contatto |
| **In evidenza** | Dal profilo, *Aggiungi sezione del profilo* -> *Consigliato* -> *Aggiungi in evidenza* -> *Link* | Appare come riquadro con immagine, subito sotto la sezione Informazioni |
| **Sezione Informazioni** | Alla fine del testo, una riga: `Profilo completo e servizi: joseddas5-dot.github.io` | LinkedIn non rende cliccabili i link nel testo, ma il recruiter lo copia |
| **Un post** | Testo qui sotto. Metti l'indirizzo nel **primo commento**, non nel post | LinkedIn mostra meno i post che portano fuori dalla piattaforma |

## Titolo del profilo proposto

```
System Engineer | Infrastrutture IT, automazione e AI applicata | Roma
```

## Testo del post

```
Ho chiuso a gennaio cinque anni su infrastrutture dove un errore di
configurazione si vede subito: postazioni, server, reti e apparati in
esercizio tutti i giorni, su nove scali italiani.

Da quel lavoro ho ricavato quattro servizi che un'azienda puo' prendere
anche uno alla volta: automazione di processi ripetitivi, assistenti AI
che rispondono citando la fonte, dati e reportistica, sistemi e sicurezza
operativa.

Ho messo tutto in una pagina sola, con una dimostrazione che si vede
scorrendo: dal censimento di un parco macchine fino al report finale.
I dati mostrati sono inventati a scopo illustrativo.

Indirizzo nel primo commento. Sono disponibile da subito, per assunzione
o con partita IVA.
```

Primo commento:

```
La pagina: https://joseddas5-dot.github.io/
```

## Nelle chat private, con clienti e fornitori

Lo stesso indirizzo funziona ovunque: WhatsApp, Telegram, email, Slack.
Chi lo apre vede la pagina completa, non puo' modificarla e non lascia dati.

---

# Misurazione delle visite (chi si interessa, senza sapere chi è)

La pagina ora conta le visite in **forma aggregata e anonima** con GoatCounter:
niente cookie, nessun dato che identifichi la singola persona. Vedi quante
persone aprono la pagina, da dove arrivano (LinkedIn, email, WhatsApp), da che
paese, quanto restano e **fino a quale sezione leggono**. Non vedi — e non è
possibile vedere — *chi* è il singolo visitatore: non è una scelta estetica, è
la cosa che ti tiene in regola e che puoi mostrare a chiunque senza rischi.

## Attivarla (cinque minuti, gratis)

1. Vai su https://www.goatcounter.com/ e **Sign up**
2. Scegli un *code* (il nome del tuo cruscotto, es. `clavijo`). Diventa l'indirizzo
   `https://clavijo.goatcounter.com`
3. Apri `index.html`, cerca la riga `var CODICE = 'TUO-CODICE';` (verso il fondo)
   e sostituisci `TUO-CODICE` con il tuo code. Salva.
4. Ricarica i file su GitHub. Da quel momento il cruscotto si popola.

Finché lasci `TUO-CODICE`, la misurazione resta **spenta**: nessuna richiesta
esterna parte dalla pagina.

Nel pannello di GoatCounter, in *Settings*, puoi tenere il cruscotto privato
(solo tu) oppure renderlo pubblico. Tienilo **privato**.

## Capire da quale canale arriva l'interesse

Usa lo stesso indirizzo con un'etichetta diversa a seconda di dove lo metti.
GoatCounter le mostra separate, così sai cosa funziona:

- LinkedIn (contatto/In evidenza):  `https://joseddas5-dot.github.io/?ref=linkedin`
- Post LinkedIn:                     `https://joseddas5-dot.github.io/?ref=post`
- Email:                             `https://joseddas5-dot.github.io/?ref=email`
- WhatsApp / chat:                   `https://joseddas5-dot.github.io/?ref=chat`

La persona vede sempre la stessa pagina; cambia solo l'etichetta che resta a te.

## Cosa NON fa, di proposito

Non registra nomi, non mette cookie, non segue la persona su altri siti e non
collega una visita a un'identità. Volevi la tracciabilità dell'**interesse**:
quella ce l'hai. L'identità del singolo, di nascosto, no — ti esporrebbe a una
sanzione del Garante e, se un recruiter lo scoprisse, farebbe più danni del
vantaggio. Il file da inviare in chat privata (`JoseGabrielClavijo-profilo.html`)
non contiene la misurazione: funziona anche senza rete e non comunica nulla.

## Cosa misura, voce per voce (tutto anonimo)

Nel cruscotto di GoatCounter, dopo l'attivazione, trovi:

- **Visitatori unici** — quante persone diverse aprono la pagina, non solo
  quante aperture. Conteggio anonimo: un'impronta giornaliera che il servizio
  scarta subito, senza IP conservato e senza cookie. Vedi il numero, non chi.
- **Provenienza** — da quale canale arrivano (vedi gli indirizzi `?ref=` sopra),
  da che paese, con che dispositivo.
- **Tempo di permanenza** — eventi `tempo/30s`, `tempo/2min`, `tempo/5min`:
  quante persone restano almeno quel tempo. Danno la distribuzione di quanto
  la pagina trattiene.
- **Zona che interessa di piu'** — eventi `zona/<nome sezione>`: la pagina conta
  quale sezione resta davanti agli occhi piu' a lungo e la segnala. Il cruscotto
  somma i voti di tutti e ti dice qual e' la parte che cattura di piu'.
- **Sezioni raggiunte** — eventi `sezione/<nome>`: fin dove la gente scorre
  (per capire se si fermano prima dei servizi).

Quello che il cruscotto **non** contiene, per scelta e per legge: il nome o
l'identita' del singolo visitatore. "Il singolo utente" lo conti come unita'
anonima distinta, con il suo tempo e la sua zona, ma senza poter sapere chi e'.
