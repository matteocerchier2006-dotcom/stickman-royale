# Stickman Royale

Un gioco per telefono in stile Clash Royale, disegnato a penna su un quaderno a quadretti: penna blu contro penna rossa.

## Come si gioca

- Apri `index.html` nel browser (anche dal telefono).
- Tocca una carta, poi tocca la tua metà del foglio per schierarla.
- Ogni carta costa gocce d'**inchiostro**, che si ricarica da solo (più veloce nell'ultimo minuto).
- Abbatti il **Re Stickman** nemico oppure fai più corone in 3 minuti.

## Menu, mazzo e arene

- **Barattoli d'inchiostro** (al posto delle coppe): +30 se vinci, −15 se perdi, +5 se pareggi.
- **Mazzo**: scegli 6 carte tra quelle sbloccate.
- **Arene**: salendo di arena cambia il foglio, il nemico diventa più furbo e si sbloccano carte nuove.

| Arena | Barattoli | Foglio | Sblocca |
|---|---|---|---|
| 1 | 0 | Quaderno a quadretti | — |
| 2 | 100 | Quaderno a righe (fiume di caffè) | Cavalpollo, Cavaliere corazzato |
| 3 | 250 | Diario rosa (colla glitterata) | Catapulta, Drago |
| 4 | 500 | Carta da pacchi | Nemico più furbo |

I progressi restano salvati nel browser. Nella schermata Arene c'è una "Modalità prova" che regala 100 barattoli e un forziere pronto, per provare arene e forzieri.

## Carte

| Carta | Inchiostro | Cosa fa |
|---|---|---|
| Arcieri | 3 | Due arcieri che tirano da lontano |
| Cavaliere | 4 | Elmo, scudo e spada |
| Vichingo | 4 | Elmo a corna, scudo rotondo e una grossa ascia |
| Bombarolo | 4 | Lancia bombe che fanno danno ad area |
| Banda | 4 | Quattro mini-stickman |
| Cavalpollo | 4 | Stickman con la spada a cavallo di un pollo (Arena 2) |
| Squadrone | 5 | Quattro soldati con elmo e spada |
| Mago | 5 | Palle magiche ad area ("ZAP!") |
| Cavaliere corazzato | 5 | Armatura completa: subisce il 25% di danni in meno (Arena 2) |
| Catapulta | 5 | Lancia sassi contro le torri (Arena 3) |
| Drago | 5 | Vola sopra il fiume e sputa palle di fuoco ad area (Arena 3) |
| Gigante | 6 | Enorme, con la clava: attacca solo le torri |

### Animazioni di morte

Ogni personaggio muore a modo suo: il Cavaliere perde elmo e spada, al Vichingo vola via l'elmo e l'ascia si pianta per terra, il Corazzato perde l'armatura e l'omino dentro scappa gridando "aiuto!", il Gigante cade come un albero, il Mago svanisce in scintille lasciando il cappello, all'Arciere si spezza l'arco, il Bombarolo salta in aria con la sua bomba, la Banda viene cancellata a penna, il pollo scappa e il cavaliere cade, la Catapulta va in pezzi e il Drago precipita a pancia in su.

## Torri

- **Stickman Tower**: due per lato, con un arciere in cima.
- **Re Stickman**: la torre centrale, con il re che tira frecce anche lui.

## Forzieri e livelli

Vincendo una battaglia ricevi un forziere (se hai uno dei 4 spazi libero). Tocca un forziere per iniziare ad aprirlo: uno alla volta.

| Forziere | Tempo | Carte |
|---|---|---|
| Di carta | 15 secondi | 8 copie di 2 carte |
| Di legno | 1 minuto | 20 copie di 3 carte |
| D'oro | 3 minuti | 45 copie di 4 carte |

Le copie fanno salire di livello le carte (fino al livello 5): ogni livello dà +10% di vita e danno. I tempi sono corti apposta per provare il gioco.

## Modalità test

Dal menu: **Modalità test (per trovare problemi)**. Un campo di prova dove:

- metti qualsiasi carta (anche quelle bloccate) per la squadra **blu** o **rossa**, in qualsiasi punto;
- accendi o spegni il **nemico automatico**, metti in **pausa**, vai **avanti di un passo** o cambi **velocità** (0.25x – 4x);
- vedi i **raggi** di torri e truppe e le **linee dei bersagli** (chi sta mirando a chi);
- tocchi una truppa o una torre per vederne **vita, stato, bersaglio, raggio e posizione**;
- usi **inchiostro infinito**, **torri invincibili**, **ripara torri** e **pulisci campo**;
- lanci i **test automatici** (carte, raggio delle torri, ponti, Drago, armatura, animazioni di morte, battaglia caotica di 90 secondi);
- leggi il registro degli **errori** e lo copi con un tasto.

## Suoni

Tutti gli effetti sonori sono generati dal gioco (nessun file audio). Si spengono con il pulsante dell'altoparlante nel menu.

## Installarlo sul telefono come app

1. Su GitHub: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, scegli **main** e **/ (root)**, poi **Save**.
2. Dopo un minuto il gioco è online su `https://matteocerchier2006-dotcom.github.io/stickman-royale/`.
3. Apri quell'indirizzo con Chrome sul telefono e tocca **Installa sul telefono** nel menu del gioco (oppure ⋮ → **Aggiungi a schermata Home**).

Si apre a schermo intero e funziona anche senza internet. Quando aggiorni il gioco, aumenta `VERSIONE` in `sw.js`.

Tutto il gioco è in un unico file `index.html`, senza librerie esterne (solo i font Google "Gochi Hand" e "Patrick Hand").
