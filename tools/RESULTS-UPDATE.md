# Quarterly results update: method (pilot: TCS Q2FY27, 9-Oct-2026)

A short (4 printed A4 pages) note written the trading day after a company reports, revising estimates, target and
rating. Each quarter's update is kept permanently: `research/updates/<Q>.json` (one file per quarter, never
overwritten) plus the publish snapshot in `research/versions/<date>-results-update.json` and an event in `history.json`.

Page: `http://localhost:5180/static/update.html?s=SYM` (latest update) or `...&q=Q2FY27` (a given quarter).
The library links to it from the coverage table ("Update") and the event log.

## Files

| File | Role |
|---|---|
| `data/raw/SYM/research/updates/<Q>.json` | The update content (written by the authoring script; read via `/api/model/SYM` → `research.updates[]`) |
| `tools/authoring/SYM.update-<Q>.js` | Authoring script: facts, quotes, sources, the implied quarterly estimate; reads new estimates/target from the model and old estimates from `history.json` |
| `data/raw/SYM/research/assumptions.json` | Revised forecast drivers, `asOf` = update date; add a `_<q>Why` note per changed driver |
| `public/update.html`, `public/update.js` | The page (generic: works for any company with an update file) |
| `src/excel-update.js` | Adds a "<Q> update" sheet to the workbook (no-op without an update file) |
| `tools/snap-update.js` | Page check: screenshots, A4 page count, NaN/undefined/{{token}} scan |
| `tools/authoring/TCS.update-Q2FY27.js` | The worked example to copy |

## Steps

1. **Date and price.** Find the results date (exchange filing / call date). Update date = next trading day. Price =
   that day's close: `data/market/closes/<date>.json` if present, else Screener's series point for that date.
2. **Sources (public by the update date only).** Press release, fact sheet, earnings-call transcript (the call is
   public when held; the transcript file is usually filed days later: cite the call date), results-day news, a
   pre-results consensus (poll or broker preview). Save PDFs/text in your scratch folder, never in the repo.
   Note everything later in `research/updates/later-facts.json`.
3. **Implied quarterly estimate.** Our "estimate" for the quarter is the path the previous report stated (QoQ
   growth, FX, margin). Write the derivation in the results note (the TCS script shows the formula).
4. **Revise assumptions.** Copy the old file to scratch first. Change drivers with reasons (`_<q>Why`); keep the
   valuation method and multiple unless the evidence changes (say so). Set `asOf` to the update date.
5. **Build.** `node src/model.js SYM` → `node tools/authoring/SYM.update-<Q>.js` → `node src/model.js SYM`
   (the second build loads the update file into the model). The initiation authoring script must not rewrite
   `initiation.json` after the as-of moves (see the guard at the top of `tools/authoring/TCS.js`).
6. **Checks** (all must pass):
   - `node tools/snap-update.js SYM <scratch>/shots` → 4 printed pages, `bad tokens: none`, `errors: none`; look at each page.
   - `node tools/snap-ic.js SYM <scratch>/ic` → `errors: none` (the initiation page still renders).
   - Excel: `node -e "require('./src/excel').buildWorkbook('SYM').then(w=>w.xlsx.writeFile('<scratch>/SYM.xlsx'))"`, then
     `powershell -ExecutionPolicy Bypass -File tools\verify-xlsx.ps1 -Path <scratch>\SYM.xlsx` → zero error cells and
     TargetPrice = base / bull / bear. Also download `/api/excel/SYM`.
   - `node tools/lookahead.js SYM <date>` and `node tools/lookahead.js SYM <date> updates/<Q>.json` → no ISO dates after.
   - NaN check: `node -e "fetch('http://localhost:5180/api/model/SYM').then(r=>r.text()).then(t=>console.log((t.match(/.{0,80}(NaN|undefined|Infinity).{0,40}/g)||['clean']).join('\n')))"`.
7. **Publish locally** (after all checks):
   `node tools/publish.js SYM --asof <date> --type results-update --basis <Q> --update updates/<Q>.json --note "<Q>: ..."`.
   `--basis` records the quarter (otherwise a frozen model reports the previous quarter and the library keeps
   flagging "update due"); `--update` look-ahead-checks the update file and snapshots it with the version.
   publish.js runs `tools/authoring/SYM.js` first, so that script MUST carry the as-of guard (exit without writing once
   the initiation is frozen). Since 24-Dec-2026 publish.js also refuses an update whose model target, bull or bear
   differs from the note's `tp`/`bull`/`bear`: on 22-Dec nine events were published with re-derived multiples
   (TMPV, TDPOWERSYS, JYOTICNC, MARICO, MSUMI, ASTRAL, CLEAN, DRREDDY, AMBER) and had to be corrected.
   Then rebuild the update file once more (`node tools/authoring/SYM.update-<Q>.js && node src/model.js SYM`) only if
   the publish changed anything the page reads; the page reads the history marker from `history.json` live.

## Content checklist (page order)

1. Headline verdict, rating/TP (old → new), 3–4 takeaways; results table: actual vs GAM vs consensus, YoY, QoQ,
   beat/miss tags (±1.5%, ±25 bp margins, ±0.25 pp growth rates).
2. Operating metrics (verticals/segments, geographies, KPIs), management quotes with source.
3. What changed (our view), Change in Estimates (Old | New | Chg per year; margins in bp; negatives in brackets;
   key drivers below), valuation (method rows, bull/base/bear), risks.
4. Rating history (price line + numbered diamonds at each GAM report date; table No./Date/Rating/TP/Price), key
   financials, as-of note, sources, rating rule.

## Engine gaps (pilot)

- **As-of freeze drops the new quarter.** `src/model.js` treats results as public 45 days after quarter-end, so a
  model frozen at 9-Oct-2026 does not contain Q2FY27 (quarterly tables, TTM, Screener ratios). The update's
  quarter figures therefore live in the update file. A per-company result-date override would fix it.
- **Basis quarter** comes from the frozen model unless `--basis` is passed (added to `tools/publish.js`).
- **Initiation page after an update**: `initiation.json` text stays as published, but its `{{tokens}}` (target,
  scenario values, DCF lines) now fill from the revised model, so the live initiation page mixes 30-Sep text
  with 9-Oct numbers. The frozen initiation is in `versions/`. Needs a Team A decision (render the snapshot, or
  regenerate the text).
- **No server route** `/company/SYM/update` (adding it needs an app restart); the page is served from `/static/`.
- **Excel update sheet** needs an app restart to appear in `/api/excel/SYM` (the server loaded `src/excel.js` at
  start); revised forecasts and target are in the download already.
- **Consensus** is not on file: collect the poll/preview by hand per company.
- `tools/lookahead.js` scans `initiation.json` by default; pass the update file as the third argument.
