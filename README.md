# Aegiron

Aegiron è una cassaforte locale per cifrare file e cartelle direttamente nel browser. Crea un archivio `.aegiron` con una password e, se vuoi, un file chiave. Non richiede un account o un server di elaborazione.

**[Apri Aegiron](https://alexander291938937.github.io/Aegiron/)** · **[Guida d’uso](docs/guida.md)** · **[Licenza MIT](LICENSE)**

![Interfaccia di Aegiron in modalità Cifra file, senza file o password inseriti](docs/anteprima.webp)

[Anteprima su telefono in tema scuro](docs/anteprima-mobile.webp).

## In breve

1. In **Cifra file**, seleziona i file o la cartella, imposta e conferma la password, quindi scarica l’archivio.
2. In **Apri archivio**, seleziona l’archivio `.aegiron` e inserisci la stessa password. Se avevi usato un file chiave, allega anche quello.
3. Scarica i file estratti singolarmente, oppure come ZIP se sono più di uno.

I file, la password e il file chiave vengono elaborati nel browser. GitHub Pages serve la pagina statica. Per usare Aegiron senza connessione, scarica [`index.html`](index.html) e apri il file locale in un browser aggiornato.

Sono stati verificati su Chromium il recupero dei file, il rifiuto di credenziali errate e di un archivio alterato, e l’estrazione ZIP. Si tratta di test funzionali, non di un audit crittografico indipendente. Prima di affidare file importanti all’app, fai una prova di ripristino e conserva una copia di sicurezza.

## Sviluppo e pubblicazione

La pagina è autosufficiente: `index.html` contiene HTML, CSS e JavaScript, senza dipendenze esterne o passaggi di compilazione. Per provarla è possibile aprire il file oppure servirlo su localhost, ad esempio:

```sh
python3 -m http.server 8000
```

Per GitHub Pages: **Settings → Pages → Deploy from a branch → main → / (root)**. La pagina usa Web Crypto; usa HTTPS per il sito pubblicato. Il file `.nojekyll` indica a GitHub Pages di servire direttamente i contenuti statici.
