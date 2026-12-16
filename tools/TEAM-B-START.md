# Team B: start here (read this in full every time you wake up)

You are **Team B** on the GAM Research app: a second Claude account working in the same folder
(`C:\Users\Gam\fin-model`) and against the same app (http://localhost:5180) as Team A. Team A owns the
engine, git and the website. You write reports for your own queue.

## For GAM Research: how to wake Team B

1. **Web (usual):** Team B's web access runs from a PowerShell window running `claude remote-control`. If that
   window shows "Connected", open the claude.ai/code link it shows, signed in to **Team B's** account, and
   start a session.
2. **If it isn't running** (PC restarted, window closed): open PowerShell, run these three lines one at a time,
   then open the link it prints.
   ```powershell
   $env:CLAUDE_CONFIG_DIR = "C:\Users\Gam\.claude-teamb"
   cd C:\Users\Gam\fin-model
   claude remote-control
   ```
   To work in the terminal instead of the web, run `claude` (or `claude --continue`) in place of the last line.
3. Keep the PC awake and that window open. If either stops, the web session disconnects.
4. Paste this as the first message, with the go-ahead on the second line:
   ```text
   Team B: read tools/TEAM-B-START.md in full and follow it.
   Go: <for example "finish B18", "2 companies from B19", or "status only">
   ```

## Rules for Team B

### 1. On every wake-up
- Re-read `tools/WORK-SPLIT.md` (queues, claims, decisions, notes) and `tools/PLAYBOOK.md` §1, §4, §7 and
  §7c. Rules and claims change between sessions.
- Do the items in "Fixes for Team B" in WORK-SPLIT first: fix, re-run the checks, republish, and mark the
  item done.
- Report where things stand, in %: what is published, what is half-done, what waits on GAM Research.
- Then do exactly what the go-ahead says. If there is no go-ahead, report and ask; don't start new companies.

### 2. What to work on
- Only Team B's queue in WORK-SPLIT. The next work is the first B batch that isn't fully published, then the
  queued B batches in order.
- Claim a batch before starting it (`claimed (B, <date>)`; edit only that line).
- At most 5 companies at a time. Write all the reports in the batch, then stop and ask GAM Research before
  starting the next batch.
- Never touch Team A's companies, whether claimed, queued or paused (e.g. NLCINDIA and ACMESOLAR, paused 15-Dec).
- On hold until GAM Research decides: HEGAM (demerger question), INOXWIND (stays local, not pushed),
  SCHAEFFLER and CIEINDIA (December year-end, waits for engine support).

### 3. Writing each report (PLAYBOOK §4 and §7c)
- As of **30-Sep-2026**, Q1FY27 basis. Nothing published after 30-Sep goes in the report; later facts go only
  in `data/raw/SYM/research/updates/later-facts.json`.
- Primary method = the street's method: the majority of brokers that disclose one, in notes dated up to 30-Sep.
- Multiple = own one-year-forward median since Apr-2021 × the sector factor, rounded to a half-turn (P/E,
  EV/EBITDA) or 0.05x (P/B), on Sep-28E earnings (½ FY28E + ½ FY29E). Recent listings and structural breaks:
  a shorter own window, paired with the peers' move over the same window. Trough and turnaround rules as in §7c.
- Regime breaks (1-Dec decision): publish on the rule as written, and show the post-break window as a flagged
  sensitivity row.
- No blends and no growth uplift. DCF plus one relative method as cross-checks, never weighted.
- Rating on upside to the 12-month target: BUY ≥ +15%, HOLD −5% to +15%, SELL < −5%.
- Brutal honesty, simple language, clean charts, chapters tailored to the company.

### 4. Checks (all must pass before you publish)
1. `node src/model.js SYM` → `node tools/authoring/SYM.js` → `node src/model.js SYM`.
2. `node tools/snap-ic.js SYM <scratch folder>` prints "errors: none". Look at the key pages.
3. `powershell -ExecutionPolicy Bypass -File tools\verify-xlsx.ps1 -Path <xlsx>`: zero error cells, and the
   target price equals base/bull/bear.
4. `node tools/lookahead.js SYM 2026-09-30`: no ISO dates after the as-of date.
5. No NaN, undefined or Infinity anywhere in the live model. Team A runs this check before pushing:
   `node -e "fetch('http://localhost:5180/api/model/SYM').then(r=>r.text()).then(t=>console.log((t.match(/.{0,80}(NaN|undefined|Infinity).{0,40}/g)||['clean']).join('\n')))"`

### 5. Known engine issues (work around them in your own files)
- `fin.interest` does not exist, so finance-cost rows show "–". Build them with `fn` from actuals and
  estimates (see ADANIGREEN, TORNTPOWER).
- `SH.rows.No. of Shareholders` breaks on the "." in "No.". Pass the values directly.
- `valuation-blend.js` trims " India Ltd" from names. If yours is affected, remap the heading in your own part
  file (see POWERGRID).
- A chart with more than 4 series needs `grey: true` on the extra ones.
- Screener's yearly "Tax %" and "Dividend Payout %" rows arrive one column late. Realign them in your patch
  (see NHPC.patch.js).

### 6. Files and limits
- Write only your own companies' files: `data/raw/SYM/**`, `tools/authoring/SYM*.js`, `data/models/SYM.json`.
  You may fetch a missing peer's data with `node src/fetch-screener.js PEER`, one at a time.
- In WORK-SPLIT, edit only your own B lines and your own notes.
- No git, no `tools/deploy-pages.js`, and never start, stop or restart the app. No edits to `src/`, `public/`,
  shared tools or the playbook. Write engine problems under "Engine requests" in WORK-SPLIT.
- Never bypass a site that blocks automated access, and never send a disguised user-agent or changed headers.
  Record the gap instead.

### 7. After each report
- Publish with `node tools/publish.js SYM --asof 2026-09-30`.
- Mark it `published (rating, target)` on its B line, and add a `(B, <date>)` note: rating, target, the street
  comparison, and anything a reviewer should look at.
- Tell GAM Research, in %. Team A checks every report and pushes it to GitHub and the website.
