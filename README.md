# AI Venture Radar

Tracker für KI-Finanzierungsrunden: wer hat wie viel von wem bekommen. Englischsprachig, aiventureradar.com.

## Aufbau
- `data/site.json` – alle Firmen, Investoren, Runden und Wochenrückblicke. Wird von der Pipeline geschrieben.
- `app/` – Seiten (Next.js, statischer Export): Start, `/funding/`, `/companies/[slug]/`, `/investors/[slug]/`, `/weekly/[slug]/`
- `pipeline/` – Python: `fetch_sources.py` (RSS) → `extract_rounds.py` (Claude liest die Artikel aus) → `build_weekly.py`
- `pipeline/sources.json` – Liste der RSS-Feeds
- `.github/workflows/inhalte.yml` – läuft täglich, committet neue Daten

Solange `site.sample` in `data/site.json` auf `true` steht, zeigt die Seite Beispieldaten mit Hinweisbanner und sperrt
Suchmaschinen aus (`robots.txt`). Der erste echte Pipeline-Lauf löscht die Beispieldaten und schaltet die Seite frei.

## Lokal
```bash
npm install
npm run dev          # http://localhost:3000
npx next build       # statischer Export nach ./out
```

## Cloudflare Workers (Workers Builds, verbunden mit GitHub)
- Build-Befehl: `npx next build`
- Deploy-Befehl: `npx wrangler deploy` (liest `wrangler.jsonc`)
- Build-Variablen: `NODE_VERSION=22`, `CONTACT_EMAIL` (Kontaktadresse für Impressum, Datenschutz, About)

## GitHub-Secret
- `ANTHROPIC_API_KEY` (Settings → Secrets and variables → Actions)
