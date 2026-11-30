# Stickman Royale

Un gioco per telefono in stile Clash Royale, disegnato a penna su un quaderno a quadretti: penna blu contro penna rossa.

## Come si gioca

- Apri `index.html` nel browser (anche dal telefono).
- Tocca una carta, poi tocca la tua metà del foglio per schierarla.
- Ogni carta costa gocce d'**inchiostro**, che si ricarica da solo (più veloce nell'ultimo minuto).
- Abbatti il **Re Stickman** nemico oppure fai più corone in 3 minuti.

## Il Viaggio del Re

Il Re Stickman si è perso lontano dal suo regno e, guidato da un vecchio gufo con gli occhiali, deve attraversare sette terre per tornare a casa. Ogni tappa ha un paesaggio, un racconto e un avversario finale. Vincendo una tappa si apre la successiva e un nuovo alleato si unisce al viaggio.

| Tappa | Paesaggio | Avversario | Si unisce al viaggio |
|---|---|---|---|
| 1 | La Selva Smarrita: bosco buio, nebbia, torrente nero | Le Tre Bestie | Squadrone |
| 2 | La Terra dei Giganti: colline, massi e pecore enormi | Il Gigante Pastore | Gigante |
| 3 | L'Isola dell'Incantatrice: palme, fiori e un tè che trasforma in polli | L'Incantatrice | Cavalpollo |
| 4 | Lo Stretto delle Voci: onde, scogli e un gorgo | La Regina delle Onde | Catapulta |
| 5 | Le Spirali di Fuoco: cerchi che scendono, fiamme e lava | Il Signore delle Braci | Drago |
| 6 | La Montagna dei Gradini: alba e terrazze | Il Guardiano della Soglia | Cavaliere corazzato |
| 7 | I Cieli di Luce: cerchi dorati e stelle | Il Custode delle Stelle | — |

Alla fine c'è il racconto del ritorno a casa. Le tappe già superate si possono rigiocare dalla mappa del Viaggio.

- **Barattoli d'inchiostro**: +30 se vinci, −15 se perdi, +5 se pareggi.
- **Mazzo**: scegli 6 carte tra quelle che si sono unite al viaggio.
- Nella schermata del Viaggio c'è una "Modalità prova" che sblocca la tappa successiva.

## Grafica 3D

Il campo di battaglia è una vera scena 3D fatta con il motore **Babylon.js** (il file `babylon.js` è nel repository, così il gioco non dipende da altri siti e funziona anche offline).

- **Telecamera** più vicina al campo, inclinata come nei giochi di carte e battaglie.
- **Luci e ombre** morbide, bagliori sulle cose magiche (cristalli, fuoco, stelle).
- **Paesaggio** diverso per ogni tappa: alberi tondi, abeti, pecore, palme, coralli, rocce di lava, nuvole e cristalli, con una cornice attorno al campo.
- **Fiume** con l'acqua che scorre e i sassi sulle sponde; ponti di legno con i paletti.
- **Torri** in stile cartoon: torri rotonde con il ballatoio di legno e gli stendardi, castello del Re con quattro torrette dal tetto colorato (blu le tue, rosse quelle nemiche).

Tutti i personaggi sono modelli 3D in stile cartoon, con la testa grande, gli occhi grandi e le espressioni: Cavaliere, Mago, Vichingo, Arcieri, Squadrone, Bombarolo, Banda, Cavalpollo, Cavaliere corazzato, Gigante, Catapulta con carpentiere, Drago, il Re e i capi nemici. Sono più bassi delle torri. Le squadre si riconoscono dalla **barra della vita** (blu = tua, rossa = nemico). Le immagini delle carte sono rendering degli stessi modelli.

Nelle **Impostazioni** puoi scegliere *Alta qualità* (ombre e bagliori) oppure *Più fluida* (per i telefoni che scattano). Se il telefono non riesce a caricare il 3D, il gioco passa da solo alla versione 2D cartoon.

## Menu

La schermata principale ha le **schede in basso**: Mazzo, Battaglia, Viaggio e Impostazioni. Si cambia scheda toccandola oppure scorrendo col dito a destra e a sinistra.

Nelle **Impostazioni** ci sono il volume degli effetti sonori e della musica, la qualità della grafica, la modalità test e il pulsante per installare il gioco sul telefono.

## Aspetto dei personaggi

Ogni personaggio ha il suo colore della pelle, i capelli (corti, coda, ricci, afro, chignon, trecce, a spazzola), barba o baffi, lentiggini, occhialoni, corporatura e altezza. Negli Arcieri, nella Banda e nello Squadrone ogni omino è diverso. I vestiti (braccia e gambe) restano del colore della squadra.

## Carte

| Carta | Inchiostro | Cosa fa |
|---|---|---|
| Arcieri | 3 | Due arcieri che tirano da lontano |
| Cavaliere | 4 | Elmo, scudo e spada |
| Vichingo | 4 | Elmo a corna, scudo rotondo e una grossa ascia |
| Bombarolo | 4 | Lancia bombe che fanno danno ad area |
| Banda | 4 | Quattro mini-stickman |
| Cavalpollo | 4 | Stickman con la spada a cavallo di un pollo  |
| Squadrone | 5 | Quattro soldati con elmo e spada |
| Mago | 5 | Palle magiche ad area ("ZAP!") |
| Cavaliere corazzato | 5 | Armatura completa: subisce il 25% di danni in meno  |
| Catapulta | 5 | Lancia sassi contro le torri  |
| Drago | 5 | Vola sopra il fiume e sputa palle di fuoco ad area  |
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

Dalla scheda **Impostazioni** → **Modalità test**. Un campo di prova dove:

- metti qualsiasi carta (anche quelle bloccate) per la squadra **blu** o **rossa**, in qualsiasi punto;
- accendi o spegni il **nemico automatico**, metti in **pausa**, vai **avanti di un passo** o cambi **velocità** (0.25x – 4x);
- vedi i **raggi** di torri e truppe e le **linee dei bersagli** (chi sta mirando a chi);
- tocchi una truppa o una torre per vederne **vita, stato, bersaglio, raggio e posizione**;
- usi **inchiostro infinito**, **torri invincibili**, **ripara torri** e **pulisci campo**;
- lanci i **test automatici** (carte, raggio delle torri, ponti, Drago, armatura, animazioni di morte, battaglia caotica di 90 secondi);
- leggi il registro degli **errori** e lo copi con un tasto.

## Suoni e musica

Effetti sonori e musica sono generati dal gioco (nessun file audio). C'è una musica diversa per il menu e per ogni tappa. Nel menu ci sono due pulsanti: l'altoparlante spegne gli effetti, la nota spegne la musica.

## Installarlo sul telefono come app

1. Su GitHub: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, scegli **main** e **/ (root)**, poi **Save**.
2. Dopo un minuto il gioco è online su `https://matteocerchier2006-dotcom.github.io/stickman-royale/`.
3. Apri quell'indirizzo con Chrome sul telefono e tocca **Installa sul telefono** nel menu del gioco (oppure ⋮ → **Aggiungi a schermata Home**).

Si apre a schermo intero e funziona anche senza internet. Quando aggiorni il gioco, aumenta `VERSIONE` in `sw.js`.

Tutto il gioco è in un unico file `index.html`, senza librerie esterne (solo i font Google "Lilita One" e "Nunito").
