# Aegiron

Aegiron cifra file e cartelle direttamente nel browser. Crea un archivio `.aegiron` con una password e, se vuoi, un file chiave. Non richiede un account né un server di elaborazione.

**[Sito GitHub Pages](https://alexander291938937.github.io/Aegiron/)** · **[Guida d’uso](docs/guida.md)** · **[Licenza MIT](LICENSE)**

![Aegiron, primo passaggio: selezione dei file da cifrare](docs/anteprima.webp)

[Anteprima su telefono](docs/anteprima-mobile.webp).

## In breve

1. Scegli **Cifra file** oppure **Apri archivio**.
2. Seleziona i file o l’archivio e premi **Continua**.
3. Inserisci la password. Per cifrare, confermala. Se usi un file chiave, allegalo nelle opzioni avanzate.
4. Scarica l’archivio protetto o i file estratti. Su telefono, quando l’archivio o lo ZIP è pronto, tocca **Scarica**.

I dati, la password e il file chiave vengono elaborati nel browser. GitHub Pages serve solo la pagina statica. Per una copia locale scarica [`index.html`](index.html) e aprilo in un browser che offra Web Crypto in quel contesto. Su telefono è preferibile aprire la pagina **HTTPS** in Chrome o Safari, non nel visualizzatore di una chat o di un’app di file.

Il layout e i flussi di cifratura, riapertura e download sono stati verificati con Chromium e WebKit, anche con schermi mobili simulati. I test funzionali non sono un audit crittografico indipendente. Prima di affidare file importanti all’app, fai una prova di ripristino e conserva una copia di sicurezza.

## Recupero dei file danneggiati

Apri [Recupera file](https://alexander291938937.github.io/Aegiron/recovery.html) dal menu iniziale. Il recupero avviene nel browser senza modificare l’originale. Sono supportati casi specifici di troncamento per JPG, PNG, GIF, WebP semplice, BMP non compresso, PPM/PGM, WAV PCM/float e testo UTF-8 (TXT, CSV, TSV, LOG, JSONL). Il risultato è sempre una copia; non si ricostruiscono i dati mancanti. Il limite è 64 MiB per file. Gli archivi cifrati non sono supportati da questo strumento.

## Sviluppo e pubblicazione

Le pagine sono autosufficienti: `recovery.html` è lo strumento separato, mentre `index.html` contiene HTML, CSS e JavaScript, senza dipendenze esterne o passaggi di compilazione. Per provarla puoi aprire il file oppure servirlo su localhost, per esempio con `python3 -m http.server 8000`.

Per GitHub Pages: **Settings → Pages → Deploy from a branch → main → / (root)**. Il file `.nojekyll` indica a GitHub Pages di servire direttamente i contenuti statici.
