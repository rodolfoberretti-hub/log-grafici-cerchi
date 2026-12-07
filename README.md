# Una geometria variabile per la rappresentazione intuitiva, leggibile e fedele dei file di log di sistemi complessi: droni, navi, sottomarini, navette spaziali

**Griglia a cerchi e file di log compatto, per ogni mezzo complesso: droni, navi, sottomarini, navette spaziali e robot planetari, con un'adeguata progettazione matematica per ciascun mezzo.**

**Autore:** Rodolfo Berretti · ORCID [0009-0008-3313-1951](https://orcid.org/0009-0008-3313-1951) · **Versione 1.0, 7 dicembre 2026**

**English version of this page:** [README_EN.md](README_EN.md)

Un file di log grafico per sistemi complessi, che si legge a colpo d'occhio e resta fedele alle misure registrate. Il sistema misura e decide; il file di log registra e codifica; chi controlla riceve, verifica e ricostruisce le figure.

**L'esempio applicativo è una spedizione su Marte**: un modulo di discesa e tre robot, 144 parametri in 4 pagine da 6 aree × 6 parametri. Marte è il banco di prova, non il limite dell'idea: lo stesso metodo si trasferisce ad altri mezzi complessi (droni, navi, sottomarini, navette spaziali) con un'adeguata progettazione matematica (vedi [Il principio geometrico](#il-principio-geometrico)).

Rispetto alla versione precedente ([alert sonori nei file di log grafici](https://github.com/rodolfoberretti-hub/alert-sonori-log-grafici)) questa versione aggiunge due cose:

1. **le caselle a cerchi con i nomi dei parametri**, che fanno risaltare subito i parametri in difficoltà;
2. **il file di log compatto**, ottimizzato per viaggiare fino alla base.

Nel suo insieme il software organizza il passaggio dell'informazione dal sistema autonomo all'analista umano: a bordo si decide; a terra si vede subito dove il sistema sta cedendo e si può ricostruire ogni evento, fotogramma per fotogramma, con le misure registrate.

> **È un'architettura dimostrativa, concreta e verificabile, su dati simulati.** Non è un sistema certificato per missioni spaziali e non è ancora stata validata su una missione reale o su hardware reale. Nomi, valori e scenari sono inventati e dichiarati, solo per provare il metodo.

## La demo

| Pagina | Indirizzo |
|---|---|
| Pagina d'ingresso | https://rodolfoberretti-hub.github.io/log-grafici-cerchi/ |
| Demo in italiano | https://rodolfoberretti-hub.github.io/log-grafici-cerchi/it.html |
| Demo in inglese | https://rodolfoberretti-hub.github.io/log-grafici-cerchi/en.html |

Ogni demo è un unico file HTML. Si apre con qualsiasi browser, senza installare programmi. Le due lingue hanno le stesse funzioni e leggono gli stessi file di log; la versione inglese scrive i numeri con il punto decimale.

## Il principio geometrico

1. **Riferimento e soglie per ogni parametro.** In progettazione, per ogni sensore si fissano il riferimento e tre soglie: **B0**, la variazione fisiologica (qui metà di B1); **B1**, l'attenzione; **B2**, il limite. Si scelgono a partire dal comportamento noto del sensore: rumore frequente, raro o legato a certe situazioni.
2. **Una scala comune.** Lo scostamento dal riferimento, qualunque sia l'unità di misura (volt, gradi, metri al secondo…), si porta su una scala comune: B0 vale 1, B1 vale 2, B2 vale 3. Fra le soglie la scala è lineare; oltre B2 è logaritmica, così anche uno scostamento molto grande resta dentro il disegno. Il segno dice se il valore cala o cresce.
3. **La forma segue la scala.** La posizione sulla scala comune decide la forma: quale zona del cerchio si colora, quanto è lunga la striscia, quale colore prende la casella. Per questo parametri con unità diverse si confrontano a colpo d'occhio.
4. **La geometria è variabile.** La stessa matematica si può disegnare con forme diverse: qui cerchi e strisce, in altri lavori dell'autore lo schema circolare e la griglia di controllo. Si sceglie la forma che fa *vedere* meglio dove il sistema sta cedendo; la misura esatta la dà la tabella dei valori.
5. **Fedeltà.** Il calcolo è deterministico e uguale a bordo e a terra: la stessa misura dà sempre la stessa figura. Per questo basta trasmettere i fotogrammi codificati e i valori, e la base rifà figure identiche.
6. **Trasferibilità.** Per un altro dominio servono riferimenti e soglie per ogni sensore, i gruppi di parametri fisicamente legati (per riconoscere un sensore guasto da un guasto reale) e le combinazioni di non ritorno. È questa la progettazione matematica da fare caso per caso.

## Le caselle a cerchi

**Perché i cerchi.** Il metodo segue un principio: è meglio *vedere* che *cercare*. Per questo abbiamo introdotto una griglia a cerchi, che fa risaltare subito i parametri in difficoltà. Il colore riempie il cerchio dal centro verso l'esterno, quindi più il parametro è grave, più superficie colorata si vede.

Rispetto alla griglia rettangolare a strisce, nel cerchio l'entità dello scostamento si apprezza un po' meno. Non è un problema, perché insieme al file di log grafico viaggia sempre la tabella dei parametri con le loro misure registrate. La griglia serve a trovare subito dove il sistema sta cedendo; la tabella dà la misura esatta.

Ogni casella della griglia è un cerchio diviso in tre aree concentriche. Ogni area corrisponde a una soglia e si colora quando il parametro la supera.

| Area | Significato | Colore |
|---|---|---|
| disco interno | entro B1, regolare | verde (verde chiaro entro B0, la variazione fisiologica) |
| primo anello | oltre B1, fino a B2 | arancione |
| anello esterno | oltre B2 | rosso |

Il colore si accumula dal centro verso l'esterno, quindi basta guardare quanto è pieno il cerchio per capire il livello. Un **pallino nero** (bianco quando il cerchio è tutto rosso) segna il valore: a sinistra del centro se il parametro scende, a destra se sale, e tanto più lontano dal centro quanto più è grande lo scostamento (B1 sul bordo del disco, B2 sul bordo del primo anello). Il centro del cerchio è segnato da una piccola croce sottile, che non si può scambiare per il pallino. Un cerchio grigio a righe indica una misura **dubbia**: sensore incoerente con i parametri del suo gruppo, in verifica o dichiarato non valido.

**Nomi nelle caselle.** In ogni pagina dedicata il nome del parametro sta sopra la sua casella, in orizzontale; i nomi lunghi vanno su due righe. La coordinata (A1, D2…) sta nell'angolo della casella e diventa un'etichetta colorata quando il parametro è in allarme. Le aree funzionali sono scritte in verticale, in grassetto, a sinistra di ogni riga, con la lettera in alto e una barra del colore del parametro peggiore dell'area. Così l'occhio trova il nome sul cerchio, senza cercarlo in un elenco, e la pagina occupa 23,1 cm su 28,6.

Sotto il cerchio, a tutta larghezza della casella, ci sono due scritte:
- il **tempo al non ritorno**, per esempio «≈ 9,9 h»;
- il **valore al non ritorno**.

Su uno schermo da 14,1 pollici verticale, guardato a 50 cm, i nomi dei parametri hanno un angolo visivo di 16′, i nomi delle aree 19′, il tempo e il valore al non ritorno 18′ e 17′. La norma ergonomica chiede almeno 16′.

Le misure precise sono nella **tabella dei valori**, che accompagna sempre la griglia: la griglia serve a trovare dove si sta cedendo, la tabella a misurarlo. Il selettore «Caselle» riporta ai cerchi senza nomi e alle strisce della versione precedente, solo per fare il confronto.

## Le emergenze e «Presa visione»

Chi guarda alla base non deve mai perdere un'emergenza e deve vederle nell'ordine giusto. Per questo la griglia mostra **un'emergenza alla volta** e mette le altre in **coda**:

- quando un sistema supera B2, la sua pagina si apre da sola (se è spuntata «Apri da sola la pagina con un parametro oltre B2») e **resta ferma**: un secondo allarme non porta via lo schermo mentre l'operatore legge;
- un'emergenza **più grave** prende invece subito lo schermo, e quella aperta torna in coda;
- le emergenze in coda si riconoscono nella fascia in alto (casella con il bordo che lampeggia e la scritta «in coda») e nella riga rossa sotto i comandi, che dice quale emergenza è aperta e quali aspettano;
- **«Presa visione»** conferma di aver visto l'emergenza aperta e passa alla successiva della coda; lo stesso fa un tocco sulla casella in coda. Spegne anche il suono in corso.

L'ordine della coda segue, nell'ordine: la gravità della conseguenza, decisa in progettazione (4: perdita della navetta, nessun ritorno a casa; 3: perdita del collegamento con la Terra; 2: perdita di un robot; 1: perdita di dati scientifici); il tempo al non ritorno; quanto il parametro peggiore è oltre B2; la coerenza con i parametri del suo gruppo.

Esempio, scenario A: a T+42 h si apre il Robot 2 (corrente dei motori delle ruote oltre B2, classe 2). A T+43 h il modulo perde margine sul collegamento con la Terra (classe 3): prende lo schermo e il Robot 2 va in coda. Dopo la «Presa visione» sul modulo, nella stessa schermata compare il Robot 2.

## Gli alert sonori

Gli alert sonori sono due, perché segnalano solo guasti gravi:

| Suono | Quando suona |
|---|---|
| **3 toni acuti** (880 Hz, 0,2 s ciascuno) | un parametro supera la soglia B2 |
| **tono lungo grave** (220 Hz, 5 s) | si perde il segnale fra la navetta e la Terra |

Il superamento di B1 non suona: si vede solo come colore. I browser fanno suonare una pagina solo dopo un clic, perciò i suoni partono dopo «Avvia». I tasti «Ascolta» fanno sentire i due suoni prima della simulazione. Quando suonano i 3 toni, il fotogramma successivo aspetta che finiscano.

I 3 toni suonano anche quando la base **rilegge il log ricevuto**: andando avanti con ▶ o con «Prossimo oltre B2», nel fotogramma in cui un parametro supera B2. Con ◀ e con il cursore non suonano, per non avere una raffica di toni scorrendo.

## Come si usa

1. Scegli lo scenario con i tasti **A** o **B** in cima al pannello.
2. Se vuoi simulare la perdita del segnale, spunta **«Perdita del segnale a T+50 h, senza ripristino»**. Da quel momento la base vede solo l'ultimo fotogramma ricevuto e scrive nel suo **registro**, come evento di terra distinto dagli eventi di bordo, l'ultimo fotogramma ricevuto (T+50 h) e l'ora in cui ha constatato l'interruzione (T+51 h, primo fotogramma mancato). «Salva fotogramma» salva l'ultimo fotogramma ricevuto con questa riga, mai un fotogramma che la base non ha avuto.
3. Premi **«Avvia»**. I fotogrammi arrivano uno alla volta, come a terra: ogni fotogramma corrisponde a un'ora di missione.

**Scenario A**, ruote del Robot 2 e collegamento del modulo:
- T+42 h: corrente dei motori delle ruote del Robot 2 oltre B2;
- T+43 h: margine del relay del modulo oltre B2, che fa scattare la combinazione «Collegamento del modulo» (classe 3);
- T+44 h: pacchetti persi oltre B2.

**Scenario B**, tempesta di polvere:
- T+36 h: carica della batteria del modulo oltre B2 insieme alla potenza dei pannelli oltre B1: è un non ritorno vero di classe 4, perdita della navetta, nessun ritorno a casa;
- T+41 h: potenza dei pannelli del modulo oltre B2;
- T+42 h: corrente dei motori delle ruote del Robot 2 oltre B2;
- T+44 h: polvere sui pannelli del modulo oltre B2;
- T+50 h: visibilità delle camere del Robot 1 oltre B2, confermata dall'opacità dell'atmosfera;
- T+55 h: opacità della polvere oltre B2 (solo senza la perdita del segnale).

## Il file di log

### A bordo: il file da trasmettere

Il tasto **«Memorizza il file di log da trasmettere»** salva il file `marte-log.rcap.gz`. Contiene i fotogrammi codificati e i **valori esatti** di tutti i 144 parametri, ma non i disegni: la base ha le stesse regole di bordo e i disegni li rifà da sé.

| | Peso |
|---|---|
| Un fotogramma codificato | 168–207 byte (9 bit per ciascuno dei 144 parametri, più allarmi e decisioni) |
| I valori esatti di un fotogramma | 1.152 byte (144 valori a 64 bit, identici bit per bit a quelli di bordo) |
| 61 fotogrammi, scenario A, compressi | **7.127 byte** |
| 61 fotogrammi, scenario B, compressi | **8.053 byte** |
| Lo stesso log con tutti i disegni (HTML) | circa 15 MB |

Ogni fotogramma ha la sua impronta SHA-256, che copre codice e valori, e un'altra impronta copre l'intero file.

Il file lo scrive la navetta, quindi non può contenere la perdita del segnale: se il segnale non torna, il file non arriva. La perdita la registra la base, nel suo registro.

### Alla base: ricostruire il log

Il tasto **«Base: apri il log ricevuto»** chiede di scegliere il file arrivato. Per provarlo, si può usare il file appena salvato con «Memorizza il file di log da trasmettere», oppure uno dei file di esempio. La pagina fa tre cose:

1. **Controlla la struttura e le impronte.** Prima la struttura: intestazione, numero dei fotogrammi, lunghezze, 144 valori per fotogramma, ore in ordine, nessun byte in più o in meno. Un file malformato viene rifiutato senza interpretarlo, con il motivo. Ci sono anche dei limiti, perché un file fatto apposta non possa occupare tutta la memoria: al massimo 16 MB compresso, 64 MB decompresso (la decompressione si ferma appena li supera) e 20.000 fotogrammi. Un log di 61 fotogrammi pesa circa 8 kB compresso e 84 kB decompresso. Poi le impronte, del file e di ogni fotogramma. Un fotogramma con l'impronta non corrispondente viene **bloccato**: al suo posto compare «FOTOGRAMMA NON VERIFICATO», e figura, stati, decisioni e valori non vengono mostrati né usati per i fotogrammi successivi.
2. **Mostra il log sullo schermo**, fotogramma per fotogramma, con le frecce, il cursore e il tasto «Prossimo oltre B2», con i 3 toni dove un parametro supera B2. Per ogni fotogramma ci sono:
   - la fascia di sintesi con le variazioni;
   - la **pagina in evidenza a tutta larghezza**, cioè la pagina con il parametro peggiore oltre B1;
   - le quattro griglie affiancate come riepilogo;
   - l'elenco dei parametri fuori dalla norma, con il tempo e il valore al non ritorno;
   - la **tabella completa dei valori** dei 144 parametri, con riferimento, B1, B2, stato, tempo e valore al non ritorno.
3. **Salva tutto, se serve.** Il tasto «Salva il log ricostruito (HTML)» crea il file `marte-log-ricostruito.html`, che si apre con qualsiasi browser.

Su un monitor da 24 pollici Full HD, guardato a 60 cm, nella pagina in evidenza il tempo e il valore al non ritorno arrivano a 18′ e 17′ nella vista sullo schermo e a 20′ e 19′ nel file salvato; i nomi dei parametri a 17′ e 18′.

Controlli fatti in entrambi gli scenari:
- le figure ricostruite alla base sono **identiche carattere per carattere** a quelle di bordo: 305 figure, cioè 61 fotogrammi × 5 figure;
- la tabella ricostruita alla base è **uguale cifra per cifra** a quella di bordo: 10.553 righe per scenario (61 fotogrammi × 173 righe), nessuna differenza;
- cambiando un solo bit nel codice o in un valore di un fotogramma, l'alterazione viene rilevata in quel fotogramma e nell'impronta del file, e il fotogramma viene bloccato;
- vengono rifiutati, con il motivo, le «bombe gzip» (80 MB di zeri compressi in 80 kB, fermati al limite di 64 MB in un decimo di secondo), i file compressi oltre 16 MB, quelli con più di 20.000 fotogrammi dichiarati, i file troncati, con byte in più, con più fotogrammi dichiarati di quelli presenti, con zero fotogrammi, con una lunghezza del codice fuori dai limiti, con 143 valori invece di 144, con i fotogrammi fuori ordine, con un codice di struttura errata anche se la sua impronta è stata rifatta, e con la compressione danneggiata;
- 300 file casuali: tutti rifiutati, nessun errore imprevisto.

I valori viaggiano a 64 bit perché con meno bit alcuni valori che cadono a metà fra due cifre si arrotondavano diversamente: con 16 bit e con 32 bit le differenze erano circa 250 per scenario, con 64 bit nessuna. Per coerenza, la tabella di bordo mostra il tempo al non ritorno arrotondato al minuto, come nel fotogramma codificato: così griglia e tabella dicono sempre lo stesso numero.

### L'archivio completo di bordo

Il tasto **«Archivio completo di bordo»** salva due file, che restano a bordo e non si trasmettono:
- un file HTML con tutti i disegni e la tabella dei valori di bordo;
- i dati di ogni fotogramma in JSON: valori, stati, decisioni, codice e impronta.

### File di esempio

Il repository contiene i due file di log da trasmettere, già pronti: `marte-log-scenario-A.rcap.gz` (7.127 byte) e `marte-log-scenario-B.rcap.gz` (8.053 byte). Per provarli, apri la demo, premi «Base: apri il log ricevuto» e scegli uno dei due file.

### Formato del file `.rcap`

Il file è compresso con gzip. Una volta decompresso, ha questa struttura:

| Parte | Lunghezza |
|---|---|
| intestazione `RCAPLOG2` (ASCII) | 8 byte |
| numero dei fotogrammi | 2 byte |
| per ogni fotogramma: lunghezza del codice | 2 byte |
| per ogni fotogramma: codice | lunghezza indicata |
| per ogni fotogramma: lunghezza dei valori | 2 byte (1.152) |
| per ogni fotogramma: valori dei 144 parametri | 8 byte ciascuno, virgola mobile IEEE 754 a 64 bit, ordine big-endian |
| per ogni fotogramma: SHA-256 di codice e valori | 32 byte |
| SHA-256 di tutto quello che precede | 32 byte |

Ogni fotogramma codificato contiene, nell'ordine:
- l'ora di missione: 16 bit;
- il numero delle pagine: 8 bit;
- per ciascuno dei 144 parametri, 9 bit: 2 per il livello (entro B1, oltre B1, oltre B2, dubbio), 1 per il verso, 6 per la posizione sulla scala;
- le unità messe in sicurezza: 8 bit;
- i parametri oltre B1 con il tempo al non ritorno in minuti: 8 + 16 bit ciascuno;
- le decisioni autonome prese a bordo: 8 bit per il numero, poi 48 bit ciascuna (ora, sistema, tipo, parametro, coerenza).

La pagina legge anche i file del formato precedente `RCAPLOG1`, senza valori.

### Impronte e firma

Le impronte SHA-256 dimostrano che il file corrisponde alle impronte che contiene, **non chi lo ha prodotto**: chi altera un fotogramma potrebbe anche ricalcolarne le impronte. In un'applicazione reale la navetta firma il file con una chiave privata (per esempio Ed25519) e la base verifica la firma con la chiave pubblica caricata in progettazione. Questa dimostrazione non firma, perché in una pagina pubblica la chiave privata sarebbe visibile a tutti e la firma non dimostrerebbe nulla.

## Verifiche

### Eseguite

I file `verifica_esempi.py`, `verifiche.js`, `azioni_casuali.js` e `package.json` contengono le prove che controllano le proprietà dichiarate in questo README; chiunque può rifarle (istruzioni in [`VERIFICHE.md`](VERIFICHE.md)):
- una verifica indipendente dei file di esempio in Python, con la sola libreria standard: formato, lunghezze e tutte le impronte;
- 18 verifiche automatiche per ciascuna delle due pagine, italiana e inglese (36 in tutto), con Node.js e Playwright nel browser Chromium: figure identiche, tabella cifra per cifra, fotogrammi alterati bloccati, 14 tipi di file malformati e 300 file casuali rifiutati, formato precedente, suoni nella rilettura, registro della base, impaginazione, angoli visivi, emergenze in coda, nessun errore. Tutte superate il 7 dicembre 2026; sulla versione precedente della pagina ne falliscono 6, cioè le verifiche sanno trovare i difetti.
- una prova con azioni casuali su tutti i comandi delle due pagine: 24.000 azioni, nessun errore.

L'autore ha inoltre controllato a vista la pagina su un cellulare in orizzontale.

### Ancora da eseguire

- **Prova di lettura con persone** (circa 10): tempo per trovare il parametro oltre B2 ed errori nel dire se un parametro cala o cresce, con i cerchi e con le strisce.
- **Altri browser:** le verifiche automatiche girano su Chromium; Firefox e Safari non sono ancora stati provati in modo automatico.
- **Dati reali:** misure di sensori veri e telemetria reale al posto dei valori simulati.
- **Collegamento reale:** ritardi, perdite e ripristini del segnale su un canale vero.
- **Firma crittografica** del file di log (vedi [Impronte e firma](#impronte-e-firma)).
- **Validazione su hardware** e qualifica per l'uso operativo.

## Pubblicazioni di riferimento

- *File di log grafici multipli per più sistemi complessi indipendenti a gestione autonoma* (italiano), DOI [10.5281/zenodo.24476255](https://doi.org/10.5281/zenodo.24476255)
- *Multiple graphical log files for several independent, autonomously managed complex systems* (inglese), DOI [10.5281/zenodo.24477890](https://doi.org/10.5281/zenodo.24477890)
- Schema circolare: DOI italiano [10.5281/zenodo.24398663](https://doi.org/10.5281/zenodo.24398663), DOI inglese [10.5281/zenodo.24399196](https://doi.org/10.5281/zenodo.24399196)
- Brevetto 1183052: DOI [10.5281/zenodo.18519910](https://doi.org/10.5281/zenodo.18519910)

## Licenza

© 2026 Rodolfo Berretti · versione 1.0 del 7 dicembre 2026. Il progetto è rilasciato apertamente per la comunità scientifica, tecnica e didattica, con due licenze:

- **Metodo, schemi grafici e documentazione:** [Creative Commons Attribuzione 4.0 Internazionale (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.it). Puoi condividere, studiare e adattare il materiale per qualsiasi scopo, anche commerciale, **a condizione di citare l'autore**, indicare un collegamento alla licenza e dire se hai fatto modifiche. Quali parti sono coperte, e come citarle, è scritto nel file [`LICENSE-CC-BY-4.0.md`](LICENSE-CC-BY-4.0.md).
- **Codice sorgente (HTML / JavaScript):** [licenza MIT](https://opensource.org/license/mit), testo completo nel file [`LICENSE`](LICENSE). Puoi usare, copiare, modificare e integrare il codice in altri sistemi, **a condizione di mantenere la nota di copyright** con il nome dell'autore.

## Come citare

Chi usa il metodo, gli schemi grafici o il codice in ricerche, prototipi o pubblicazioni **deve citare l'autore**:

> **Berretti, R. (2026).** *File di log grafici multipli per più sistemi complessi indipendenti a gestione autonoma.* Zenodo. DOI: [10.5281/zenodo.24476255](https://doi.org/10.5281/zenodo.24476255) · Versione inglese: *Multiple graphical log files for several independent, autonomously managed complex systems*, DOI: [10.5281/zenodo.24477890](https://doi.org/10.5281/zenodo.24477890) · ORCID: [0009-0008-3313-1951](https://orcid.org/0009-0008-3313-1951)
>
> Demo: *Una geometria variabile per la rappresentazione intuitiva, leggibile e fedele dei file di log di sistemi complessi: droni, navi, sottomarini, navette spaziali*, https://github.com/rodolfoberretti-hub/log-grafici-cerchi

Il file [`CITATION.cff`](CITATION.cff) fa comparire su GitHub il pulsante «Cite this repository», con la citazione pronta.

## Paternità

Il metodo e le idee sono di Rodolfo Berretti:
- la griglia;
- le soglie B0, B1 e B2;
- le caselle a cerchi, secondo il principio «meglio vedere che cercare»;
- i nomi dei parametri nelle caselle, con le aree funzionali in verticale;
- il tempo e il valore al non ritorno;
- il file di log grafico;
- il file di log ottimizzato per viaggiare, accompagnato sempre dalla tabella dei valori.

Il disegno grafico, il codice e i calcoli sono stati sviluppati con l'assistenza di Claude (Anthropic), e poi verificati.
