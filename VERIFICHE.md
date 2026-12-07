# Verifiche

Questi file contengono le prove che controllano che la demo faccia davvero quello che dichiarano i README. Chiunque può rifarle.

## 1. Verifica indipendente dei file di esempio (Python)

Usa solo la libreria standard di Python 3 e **non usa il codice della pagina**: rilegge il formato `RCAPLOG2` come è descritto nel README e ricalcola tutte le impronte SHA-256.

```
python3 verifica_esempi.py
```

Si possono indicare anche altri file: `python3 verifica_esempi.py mio-log.rcap.gz`.

## 2. Verifiche della pagina (Node.js e Playwright)

Aprono la pagina italiana `it.html` e quella inglese `en.html` in un browser Chromium senza finestra e controllano 18 proprietà per ciascuna, 36 in tutto:

| Verifica | Cosa controlla |
|---|---|
| File di esempio A e B | 61 fotogrammi, tutte le impronte verificate, uguali ai dati della simulazione |
| Figure (A e B) | le figure ricostruite alla base sono identiche carattere per carattere a quelle di bordo: 305 per scenario |
| Tabella (A e B) | la tabella dei valori ricostruita alla base è uguale cifra per cifra a quella di bordo: 10.553 righe per scenario |
| Bit alterato (A e B) | un bit cambiato nel codice o in un valore viene rilevato e il fotogramma viene bloccato, senza figura né valori |
| File malformati | 14 casi rifiutati senza essere interpretati: bomba gzip fermata dal limite di 64 MB, file compresso oltre 16 MB, 65535 fotogrammi dichiarati (oltre il limite di 20.000), troncato, troppo corto, byte in più, fotogrammi dichiarati in più, zero fotogrammi, lunghezza del codice fuori dai limiti, 143 valori, struttura errata con impronta rifatta, fotogrammi fuori ordine, compressione danneggiata, file che non è un log |
| File casuali | 300 file casuali, tutti rifiutati, nessun errore imprevisto |
| Formato precedente | i file `RCAPLOG1`, senza valori, si leggono ancora |
| Suoni nella rilettura (A e B) | i 3 toni suonano agli stessi orari dal vivo andando avanti; né indietro né con il cursore |
| Perdita del segnale | il registro della base scrive l'ultimo fotogramma ricevuto e l'interruzione constatata; «Salva fotogramma» salva solo l'ultimo fotogramma ricevuto |
| Impaginazione | nessuna scritta fuori dalla figura o sovrapposta, su 4 pagine × 2 scenari × 3 ore |
| Angoli visivi | nomi, tempo e valore al non ritorno almeno 16′ sullo schermo da 14,1 pollici a 50 cm |
| Emergenze in coda | aprire la pagina delle variazioni con emergenze in coda non dà errori |
| Errori | nessun errore nella pagina durante le verifiche |

Servono Node.js (18 o successivo) e una connessione per scaricare la prima volta Playwright e il browser Chromium (circa 150 MB):

```
npm install
npm test
```

Il risultato elenca ogni verifica come SUPERATA o FALLITA e termina con il totale, per esempio «36 verifiche superate su 36». Per una sola lingua: `node verifiche.js it` oppure `node verifiche.js en`. Se una verifica fallisce, il programma esce con codice 1.

## 3. Azioni casuali (Node.js e Playwright)

`azioni_casuali.js` usa le due pagine come farebbe un utente distratto: migliaia di azioni a caso su tutti i comandi (scenari, avanzamento ora per ora e salti, pagine, forma delle caselle, perdita del segnale, apertura automatica, presa visione, suono, avvio, log ricevuto, salvataggi) e si ferma al primo errore. Trova anche gli errori a cui nessuno ha pensato.

```
npm run azioni
```

Risultati del 7 dicembre 2026: 24.000 azioni (4 sequenze casuali × 3.000 azioni × 2 lingue) sulla versione definitiva, nessun errore. Sulla versione precedente della pagina la prova ha trovato l'errore delle emergenze in coda in 2 esecuzioni su 2.

Le verifiche usano le funzioni che la pagina espone per le prove in `window.__marte`. I file casuali cambiano a ogni esecuzione.

**Prova che le verifiche sanno fallire:** fatte girare sulla versione precedente della pagina italiana, quella che mostrava ancora i fotogrammi alterati, non controllava il formato e andava in errore aprendo le variazioni con emergenze in coda, le verifiche ne segnalano 6 su 18 come FALLITE (bit alterato nei due scenari, file malformati, file casuali, emergenze in coda, errori nella pagina). Sulla versione senza i limiti di dimensione fallisce la verifica dei file malformati, proprio sui tre casi dei limiti.
