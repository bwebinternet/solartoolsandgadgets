# Solar Tools & Gadgets

Kaufberatungen für Solar-Gadgets im Datenblatt-Stil (USA, Englisch), solartoolsandgadgets.com.
Gleiche Technik wie campervanfinds.com.

## Aufbau
- `data/site.json` – Kategorien (mit Kürzel CH/PS/LT/GD/PV) und Guides. Jeder Guide hat `spec_keys` (3 Spaltennamen),
  jedes Produkt `specs` mit den Werten dazu. Wird von der Pipeline geschrieben.
- `app/` – Seiten (Next.js, statischer Export): Startseite, `/guides/[slug]/`, `/category/[slug]/`, About, Disclosure, Imprint, Privacy
- `public/img/` – Kategoriefotos, Titelfotos (`guides/`), Produktfotos (`products/`)
- `pipeline/topics.json` – Themen-Warteschlange (30 Guides vorbereitet)
- `pipeline/build_guide.py` – Claude plant den Guide, SerpAPI liefert echte Amazon-Produkte, Claude schreibt Texte und Specs (nur aus den Produktdaten)
- `pipeline/make_images.py` – Titelfotos über Higgsfield; `fix_images.py` nimmt sonst das Kategoriefoto
- `pipeline/hires_photos.py` – kleine Produktfotos in voller Größe von Amazon nachladen
- `.github/workflows/inhalte.yml` – Di/Do/Sa je ein neuer Guide

Solange `site.sample` auf `true` steht, zeigt die Seite Beispiel-Guides mit Hinweisbanner und sperrt Suchmaschinen aus.
Der erste echte Lauf löscht die Beispiele.

## Cloudflare Workers (Workers Builds, verbunden mit GitHub)
- Build `npx next build`, Deploy `npx wrangler deploy`
- Build-Variablen: `NODE_VERSION=22`, `CONTACT_EMAIL`

## GitHub
- Secrets: `ANTHROPIC_API_KEY`, `SERPAPI_KEY`, `HF_API_KEY`
- Variable (optional): `AMAZON_TAG` – eigene Tracking-ID dieser Seite
