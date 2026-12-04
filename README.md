# AfterNine – website

De website van **AfterNine**, de app die toont welke fuiven, studentenavonden en clubevents er vanavond in je buurt zijn.

🌐 **Live:** [afternine.xyz](https://afternine.xyz)

## Pagina's

| Bestand | Pagina |
|---|---|
| `index.html` | Landingspagina |
| `privacy.html` | Privacybeleid |
| `voorwaarden.html` | Gebruiksvoorwaarden |

Alle pagina's zijn tweetalig (Nederlands en Engels). `lang.js` kiest de taal in deze volgorde: de parameter `?lang=nl` of `?lang=en`, daarna de eerder gekozen taal, daarna de taal van de browser. Bezoekers wisselen met de NL/EN-knop rechtsboven.

## Structuur

```
├── index.html         landingspagina
├── privacy.html       privacybeleid
├── voorwaarden.html   gebruiksvoorwaarden
├── style.css          gedeelde opmaak (zwarte achtergrond, rode accentkleur)
├── lang.js            taalkeuze NL/EN
├── demo.js            geanimeerde app-demo op de landingspagina
├── brand/             huisstijlgids (NL en EN), logo's en app-iconen
├── favicon.ico/.svg   browsericoon
├── apple-touch-icon.png  icoon voor iPhone-startscherm
├── site.webmanifest   naam en iconen voor Android
├── og-image.png       voorbeeldafbeelding voor gedeelde links, Engels (1200×630)
├── og-image-nl.png    dezelfde, Nederlands (gebruikt door /brand/)
├── CNAME              eigen domein voor GitHub Pages
└── .nojekyll          Jekyll uitschakelen
```

Gewone HTML, CSS en JavaScript, zonder build-stap of dependencies.

## Lokaal bekijken

Open `index.html` in je browser, of start een kleine server:

```bash
python -m http.server 8000
```

en ga naar http://localhost:8000.

## Hosting

- Gehost met **GitHub Pages** vanaf de branch `main` (map `/`).
- Domein `afternine.xyz` is geregistreerd bij GoDaddy:
  - 4 A-records voor `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - een CNAME-record `www` → `prisko.github.io`
- Wijzigingen op `main` staan na ongeveer een minuut online.

## Contact

[contact@afternine.xyz](mailto:contact@afternine.xyz)

---

© AfterNine
