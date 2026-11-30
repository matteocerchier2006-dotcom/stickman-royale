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
| 2 | 100 | Quaderno a righe (fiume di caffè) | Cavalpollo |
| 3 | 250 | Diario rosa (colla glitterata) | Catapulta |
| 4 | 500 | Carta da pacchi | Nemico più furbo |

I progressi restano salvati nel browser. Nella schermata Arene c'è una "Modalità prova" che regala 100 barattoli per provare le arene.

## Carte

| Carta | Inchiostro | Cosa fa |
|---|---|---|
| Ninja | 2 | Velocissimo, poca vita |
| Arcieri | 3 | Due arcieri che tirano da lontano |
| Cavaliere | 4 | Elmo, scudo e spada: molto resistente |
| Cavalpollo | 4 | Stickman con la spada a cavallo di un pollo. Coccodè! |
| Bombarolo | 4 | Lancia bombe che fanno danno ad area |
| Banda | 4 | Quattro mini-stickman |
| Mago | 5 | Palle magiche ad area ("ZAP!") |
| Catapulta | 5 | Lancia sassi da lontano, solo contro le torri |
| Gigante | 6 | Enorme, con la clava: attacca solo le torri |

## Torri

- **Stickman Tower**: due per lato, con un arciere in cima.
- **Re Stickman**: la torre centrale; il re dorme finché non viene attaccato o cade una sua torre.

Tutto è in un unico file `index.html`, senza librerie esterne (solo i font Google "Gochi Hand" e "Patrick Hand").
