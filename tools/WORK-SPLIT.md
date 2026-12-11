# Work split between the two teams

Two Claude accounts write reports **on the same computer, in the same folder, against the same app (http://localhost:5180)**. **Each team works only on its own queue below.** No symbol appears in both queues, so there is no overlap.

- **Team A** = the first account (owns `src/`, `public/`, shared tools, the playbook, the app server, git and the website deploy).
- **Team B** = the second account (writes its own companies' reports only; no git, no deploy, no server restarts).

## How to use this file

1. Before starting a batch: re-read this file, change the batch's status from `queued` to `claimed (team, date)` and save it (edit only that line). Team A commits this file to GitHub with everything else.
2. Work through your own queue in order (you may reorder batches within your own queue, never take symbols from the other queue).
3. When a report is published, mark the symbol `published` with its rating and target.
4. If your queue runs out, ask GAM Research to move a whole batch from the other queue; the owning team marks it `moved to A/B` first.
5. Engine gaps (banks, December year-ends, missing features) go to Team A as a note here under "Engine requests"; Team B does not edit shared files.

Queues built 23-Nov-2026: 440 companies left (BSE-500 minus 56 published minus 4 in progress). Industry labels come from the Nifty 500 list; names outside it are under "Other".

## In progress

| Symbol | Team | Status |
|---|---|---|
| M&M | A | published (SELL, ₹2,600) |
| BAJAJ-AUTO | A | published (SELL, ₹10,030) |
| HEROMOTOCO | A | published (BUY, ₹6,110) |
| TVSMOTOR | A | published (SELL, ₹3,330) |

## App change: Financials tracker (built by Team B on GAM Research's request, 04-Dec-2026)

GAM Research asked for a "Financials" tab: a quarterly results tracker in their template (GAM_BSE-500_Companies_Template.xlsx). It shows revenue, operating profit and net profit, each with YoY/QoQ growth, plus operating and net margins. Latest quarter comes first. It covers every company with a report, all companies combined at consolidated level, and one table per company. **The app needs a restart to pick it up** (Team B does not restart it).
- New files: `src/financials.js` (data builder; `LATEST` = Jun 2026/Q1FY27 per GAM Research; move it forward each results season), `public/financials.html`, `public/financials.js`, and consolidated copies in `data/financials/<SYM>/screener.json` for companies whose report uses standalone data (fetched with the new `--out` option).
- Changed shared files (small):
  - `src/server.js`: routes `/financials` and `/api/financials`.
  - `src/fetch-screener.js`: new `--out <dir>` option; default behaviour unchanged.
  - A "Financials" button on `public/index.html`, `library.html` and `initiation.html`.
- Combined totals: like-for-like growth (only companies reporting both periods). Columns that fewer than half the companies report are left blank. Covered listed subsidiaries already consolidated by a covered parent are counted once (the `CONSOLIDATED_BY` map in `src/financials.js`; extend it as coverage grows; Team A please add pairs from your coverage, e.g. SBIN→SBICARD).
- Sector-wise section: NSE sectors derived from Screener's industry via `SECTOR_OF` in `src/financials.js`; add new industries there, otherwise they show as "Other". `src/server.js` reloads `src/financials.js` when it changes, so tracker edits need no restart.
- New companies appear automatically once they have `research/initiation.json`. If the report is on a standalone basis, run `node src/fetch-screener.js SYM --out data/financials/SYM`.

## Engine requests (for Team A)

- (A, 25-Nov, from WOCKPHARMA) **kpiBlocks FIXED by Team A (25-Nov): object forms are now accepted.** Renderer limits: `kpiBlocks` had to be in array form or the Excel export fails (".for is not iterable"); the chart palette has four colours, so a fifth series crashes the chart (worked around with `slot`/`grey`). Also: no separate amortisation line (WOCKPHARMA routes Zaynich amortisation through the interest input, labelled). Open, Team A.
- Banks need a bank layout in the lender engine (deposits/CASA, fees in other income, CRR/SLR, risk-weighted capital). Until then, Team A writes all banks.
- December year-end companies (e.g. CASTROLIND, SCHAEFFLER, CIEINDIA) need December-year support before they can be written.
- (B, 23-Nov) Excel export fails ("Cannot read properties of undefined") for a segment model without an `esop` array; TMPV works around it with `esop: [0,0,0]`.
- (B, 23-Nov) `data/models/MARUTI.json` shows an as-of of 23-Oct-2026, not 30-Sep-2026; please check. TMPV used only Maruti's reported EBITDA because of it.
- (B, 23-Nov) Industrial engine has no share-issue line: a QIP before the as-of date (BHARATFORG, Sep-2026) needs a patch for the post-issue share count, and the QIP cash isn't on the balance sheet.
- (B, 23-Nov) Team B fetched `data/raw/TATATECH/screener.json` as a TMPV peer (TATATECH is in Team A's queue); refetch freely.
- (B, 23-Nov) Chart palette has only 4 colours; a fifth series crashes the chart (MOTHERSON sets it explicitly). DCF value and sensitivity grid round to ₹10, coarse for low-priced stocks.
- (B, 23-Nov) No acquisition line; and Screener back-fills restated quarters after a common-control deal (BOSCHLTD's Sep-2025 and Jun-2026 quarters show the Nov-2026 RBIC restatement), which is look-ahead. BOSCHLTD.patch.js restores the as-reported figures.
- (B, 23-Nov) Year-end change: MRF's Screener history starts with Sep-2014 and an 18-month Mar-2016 column (MRF.patch.js drops both). Treasury yield applies to net treasury, so income on debt-funded investments must go in `otherIncome`. Small Excel/engine differences can flip the ₹10 rounding of a scenario target. `snap-ic` doesn't check for raw `{{...}}` tokens.
- **FIXED by Team A (24-Nov): MROUND replaced with ROUND(x/n,0)*n in all Excel target formulas (identical for positive values); app restarted. Team B: re-run verify-xlsx for OLAELEC and publish.** (B, 24-Nov) **Blocks OLAELEC:** the Excel DCF sensitivity grid uses MROUND, which returns #NUM! when the DCF value is negative (25 error cells). Suggested fix in the export: `ROUND(x/10,0)*10`. OLAELEC is built (SELL, ₹35) and held unpublished until this is fixed; Team B will re-run the checks and publish.
- (B, 02-Dec) Team B fetched `data/raw/NTPC`, `JSWENERGY` and `CESC` `screener.json` as SARDAEN power peers (Team A companies); refetch freely.
- (B, 01-Dec) Team B fetched `data/raw/ADANIPORTS`, `JSWINFRA` and `GPPL` `screener.json` as AEGISVOPAK peers (ADANIPORTS and JSWINFRA are in Team A's queue); refetch freely.
- (B, 07-Dec) **LLOYDSME unblocked by Team B with no engine change.** Its FY21 rounded figures, and SUZLON's FY22 ones, are replaced in the patch file with the unrounded audited figures (LLOYDSME AR FY21; SUZLON AR FY22). The fix covers PBT, depreciation, interest, other income and, where needed, net profit. Excel's Model sheet follows the patched history, so zero error cells remain; published SELL ₹1,565. The IFERROR request below is still worth doing so future zero-rounded years don't need patches.
- (B, 01-Dec) **Blocks LLOYDSME:** the Excel Model sheet's ratio rows divide by profit before tax without IFERROR; Screener reports LLOYDSME's FY21 PBT as exactly 0, so 2 cells error (e.g. I142). Targets match (1,565/1,825/1,000). Fix: wrap those ratio formulas in IFERROR (or skip zero-denominator years). LLOYDSME is built (SELL, ₹1,565) and held. Also: the Excel segment history takes each segment's FY26 start from segments.json, not assumptions `base` (LLOYDSME added FY26 driver fields to match).
- (B, 04-Dec, from RAILTEL) **RAILTEL screener.json switched to standalone.** Screener's consolidated page stops at Sep-2023 (EPS frozen; 30-Sep P/E read 44.5x vs 22.5x). The old copy is kept in `data/raw/RAILTEL/research/screener-consolidated.json` (OIL precedent). Published reports that used RailTel as a peer were built on the stale figures:
  - BHARTIARTL/INDUSTOWER telecom factor: −7.8%, which becomes −8.2% on a rebuild. TATACOMM is unchanged at −7.6%.
  - IRCTC five-name P/E set: not recomputed.
  - The published snapshots are unchanged. Re-check these only if those reports are rebuilt.
- (B, 07-Dec, from APLAPOLLO) **Excel volume model is Maruti-specific.** It needs yearly volumes in company.json, otherwise hundreds of error cells appear, and its labels ("Vehicles sold", "Revenue per vehicle") show APL Apollo's tonnes under car labels. Suggested fix: take the volume unit/label from segments or assumptions. Not blocking: APLAPOLLO is published (BUY ₹3,060). Its BUY sits above every broker (median ₹2,250) because the steel-pipe peers re-rated (+30%, led by line-pipe makers MANINDS and WELCORP). Without a sector move the result is ~₹2,365 (HOLD); the tube sub-set gives ~₹2,020 (SELL). Flagged in the report: the mirror image of the HAVELLS pattern.
- (B, 07-Dec, from ASHOKLEY) **ASHOKLEY screener.json switched to standalone (the street's basis; HLF valued separately).** The consolidated copy is in `data/raw/ASHOKLEY/research/screener-consolidated.json`, and the Financials tracker uses it via `data/financials/ASHOKLEY/`. Ashok Leyland is a peer in published auto reports; if they are rebuilt, its five-year move changes from P/E −3.8% to −5.4% and EV/EBITDA −6.0% to −3.8%. The auto-OEM P/E set median at 30-Sep is unchanged at −6.9%. Published snapshots are unchanged.
- (B, 04-Dec, from IDEA) **Low-priced stocks: cover and DCF round to whole rupees / ₹10.** IDEA (₹12.95, target ₹14.0) shows price ₹13 and bull/bear ₹21/₹10 on the cover, and the DCF value and grid round to ₹10, so they show ₹0. Suggested fix: format prices below ~₹100 to one or two decimals, and round DCF values to a step proportional to price. Not blocking (IDEA published, HOLD ₹14; it computes its DCF grid unrounded in its own file).
- (B, 01-Dec) **Blocks GAIL:** `src/excel.js` (buildWorkbook) reads `data/raw/SYM/screener.json` without applying `tools/authoring/SYM.patch.js`, which `src/model.js` applies. GAIL's patch switches the model to standalone accounts, so its Excel targets come out ₹5 below the report (₹130/180/60 vs ₹135/185/65). Fix: apply the `patchRaw` hook in buildWorkbook as model.js does. GAIL is built (SELL, ₹135) and held; switching GAIL's screener.json to standalone instead would change peer moves in seven published reports. **Also blocks VAML** (built, HOLD ₹455; Excel shows ₹525/670/420 vs report ₹455/595/340). VAML's agent simulated the fix outside shared code (`scratchpad\VAML\scripts\sim-excel.js`: apply SYM.patch.js before buildWorkbook) and the workbook then matches exactly with zero errors. Also: the cover's key-figures table shows an "undefined" column when a company has only one actual year (VAML).
- (B, 24-Nov) **Possible look-ahead on covers (please check all reports):** the as-of filter doesn't catch an off-cycle Screener shareholding column dated after the as-of date (OLAELEC showed "Nov 2026"), and the cover's market cap used a post-as-of share count (after a later rights issue). OLAELEC.patch.js works around both.
- (B, 24-Nov) `data/raw/ARE&M/screener.json` is now the standalone fetch (its model basis); the consolidated copy is in `data/raw/ARE&M/research/screener-consolidated.json`. EXIDEIND's peer row for Amara Raja would change if EXIDEIND is rebuilt (sector median unchanged).
- (B, 26-Nov) `data/raw/OIL/screener.json` is now the standalone fetch (consolidated copy in `data/raw/OIL/research/screener-consolidated.json`). If ONGC is rebuilt, its sector move changes from +2.2% to +8.3% (base ₹205 unchanged; bull/bear multiples shift); point ONGC.ctx.js at the consolidated copy to keep the published numbers.
- (B, 24-Nov) Playbook question: for turnaround stocks the own forward-P/E median (on realised forward EPS) is dragged down by the years before the turnaround, and the trough rule doesn't catch them. FORCEMOT: 9.8x median → SELL ₹8,810 (−48%) vs street ₹21,470, DCF ₹14,921, EV/EBITDA ₹16,427; since-Apr-2024 median 17.5x → ₹17,140. Published per the rule; GAM Research to decide whether the rule needs a turnaround exception. Mirror case in ATGL (BUY ₹1,040 at 138x: one-third of its own-median window is the 2021-22 pre-Hindenburg bubble at 200-640x; since-Apr-2023 window gives ₹750, last 12 months ₹690, DCF ₹148, no broker coverage). A rule for regime breaks in a stock's own history would settle FORCEMOT, JBMA and ATGL. Also AEGISLOG (SELL ₹600, −56%: own median 20.8x since 2021 vs ~44x now after a re-rating; every broker ≥₹1,200; its Excel DCF shows ₹405 vs ₹150 in the report because Excel ignores the minority-to-borrowings patch). Also: Gujarat Gas is now GUJENERGY (absorbed GSPC/GSPL, May-2026); ATGL's Excel DCF shows ₹171 vs the engine's ₹148. Same pattern in JBMA (BUY ₹760 on a 51.7x own median that includes the 2023-24 e-bus re-rating; without those years 36.5x → ₹590 HOLD; DCF ₹141). Related: INDHOTEL's hotel sector move (−32.9%) rests on only two peers (EIHOTEL, LEMONTREE; CHALET excluded for flat-sale income, ITCHOTELS too new) and drives a SELL ₹540 vs street ₹840; without it ~₹790 (HOLD). GAM Research may want a minimum peer count for the sector move. RELIANCE (HOLD ₹1,200 vs street ₹1,685): with no own segment history, each segment multiple is the peers' forward median × their move (O2C 3.5x from PSU refiners, Jio 7x from a telecom set incl. Indus Towers, Retail 22.5x). Street multiples on our EPS give ₹1,766; own group P/E gives ₹1,621. Worth a rule on how to value conglomerate segments. Related (thin-peer widening): TITAN SELL ₹3,580 vs street ₹5,550 — only KALYANKJIL is a usable jeweller, so the set was widened to the DMART retail set, whose −29.6% move (TRENT −47%) cuts Titan's 59.6x own median to 42x; jewellery peer alone gives ₹4,470 (HOLD). GAM Research may want to say whether a widened set should replace or only supplement a single close peer. BLUESTARCO (SELL ₹830, −45% vs street ₹1,740): own median 38.4x mixes FY22-24 (~30x) with FY25-26 (~68x), and the appliance peers' move is −40.5% (HAVELLS −44%, WHIRLPOOL −40.5%); post-2024 window gives ~₹2,110. Published per the 1-Dec decision and flagged. HAVELLS is the mirror case (BUY ₹1,815, +79% vs street median ₹1,349): own forward P/E fell from ~60x to ~40x after Apr-2026 (stock −44% vs its five-year median) while the peers' move ex-Havells is only −8.1% (BLUESTARCO −8.1%, WHIRLPOOL −40.5%, POLYCAB −7.7%); last-12-months window gives ₹1,460, street multiples ₹1,285-1,445. Published on the rule and flagged. The sector-move rule measures peers, not the stock's own de-rating, so a stock-specific de-rating reads as upside; GAM Research may want a rule for this. DIXON (BUY ₹20,630, +57% vs street median ₹16,300, above every broker): own forward median 71.9x (EPS before Aditya/Signify one-offs) includes the 2021 and 2024-25 peaks; EMS peers thin (PGEL only; AMBER trough, KAYNES/SYRMA listed 2022), widened to PGEL + appliances set, move −8.1% → 66x; last-12-months window gives 52x, ~₹16,255 (HOLD). Published on the rule and flagged. VOLTAS (BUY ₹1,530, +43% vs street median ₹1,357): own median 68.1x on EPS before exceptionals (house practice) keeps FY23 as a normal year (₹244 cr overseas-contract provision added back), so the ~104x Apr-21 to Mar-22 weeks stay in; peers' move −24.3% → 51.5x. On reported EPS (FY23 a trough) the house forwardMedian gives 48.7x → 37x → ₹1,100 (HOLD); DCF ₹415. Published on the house practice and flagged. PGEL (SELL ₹270, −45% vs street median ₹690): own median 23.5x mixes FY22-24 (13-20x) with FY25-26 (62-89x); peers' move −24.3% (four appliance names; DIXON excluded as distorted, its trailing P/E carries the Aditya one-off gains; with DIXON ~₹210, still SELL) → 18x; post-Apr-2024 window gives 52.5x, ~₹785. Published per the 1-Dec decision and flagged. Same pattern, published and flagged: AMBER (BUY ₹10,255, +54% vs street median ₹8,525, above every broker; own median 59.7x, move −8.1% → 55x; street's 40-46x on our EPS gives ₹7,460-8,575), CROMPTON (BUY ₹415, +99% vs street median ₹327.5; own median 45.1x on EPS before the ₹716 cr Butterfly impairment, move −24.3% → 34x; stock at 17x; last-12-months window ₹275), KAJARIACER (BUY ₹1,640, +33% vs street median ₹1,403; sets the building-materials peer set in KAJARIACER.ctx.js, widened from CERA/SOMANYCERA to HDFC Sec's group: CERA, SOMANYCERA, ASTRAL, SUPREMEIND, CENTURYPLY, STYLAMIND; move −14.8% → 35x; last-12-months window ₹1,100). Stock-specific de-ratings read as upside under the sector-move rule (see HAVELLS above). WHIRLPOOL (BUY ₹1,780, +100% vs street median ₹790 from two named notes): own median 60.9x (EPS before the FY22 Elica gain; FY23 trough excluded) formed while the parent held 75% and lifted by low FY27E EPS, move −8.1% → 56x; since the parent's exit plan (Feb-2025) ₹1,545, last 12 months ₹1,320, own −40.5% de-rating ₹1,145, DCF ₹992. Parent explored a control transaction on 22-Sep-2026 (no buyer/price by 30-Sep). Published per the 1-Dec decision and flagged. BATAINDIA (BUY ₹1,085, +75% vs street median ₹755, above every broker): own median 74.5x (EPS before exceptionals) × retail move −29.6% → 52.5x; forward P/E fell from 60-100x to ~35x through FY26; last-12-months window ₹720 (still BUY), footwear sub-set ₹775, DCF ₹422. Published per the 1-Dec decision and flagged. CLEAN (BUY ₹1,265, +59% vs street median ₹790; above every broker): own median since 1-Jan-2022 (IPO months skipped) 59.5x × chemicals move −31.3% → 41x; forward P/E fell from 57-75x to ~28x after the Aug-2025 promoter block sale; window since then gives ~₹710 (SELL); EV/EBITDA ₹905, DCF ₹634. Same stock-specific de-rating pattern as HAVELLS/BATAINDIA. Published per the 1-Dec decision and flagged. SWANCORP (BUY ₹400, +43%, no standing street coverage):
  - It is a holdco: 89% of Swan Defence (SWANDEF, listed), 55% of Veritas, 63% of the Jafrabad LNG terminal. SOTP on the §4 holdco rule (GODREJIND pattern).
  - SWANDEF only re-listed in Jan-2025, so there are 6 quarter-ends of discount history. The all-quarter median is a 43.5% premium (~₹840), which I rejected. The base uses the median since SWANDEF's Mar-2026 share sale (32%); bull 20%, bear 52% at the 30-Sep level with LNG halved.
  - The bigger risk is SWANDEF's own price: ~10% free float, ~61x EV/sales against 6.6x for MAZDOCK/COCHINSHIP/GRSE. At the listed yards' multiple the value is ~₹190. GAM Research may want a rule for illiquid listed stakes inside a holdco. BEL (SELL ₹310, −20% vs street median ~₹500; 25 brokers):
  - Own forward P/E median since Apr-2021 is 25.2x × defence move +11.7% = 28x.
  - Re-rated in 2023-24 from 16-19x to 35-45x. The since-Apr-2024 window gives 36x, ₹400 (HOLD); since Apr-2023 gives ₹385.
  - Same re-rating pattern as BLUESTARCO. Published per the 1-Dec decision and flagged.
- **Question for GAM Research (POWERINDIA, 07-Dec): how far does the 24-Nov turnaround rule reach?** It is applied here to a jump from low but positive EPS: ₹22-39 in FY23-24 at 6-7% margins, then ₹86, ₹222 and ₹332E. Pre-break forward P/Es of 80-115x inflate the since-2021 median.
  - Base: own window from 1-Apr-2024 (58.3x) × same-window move −5.7% = 55x, giving SELL ₹28,255 (−7.8%).
  - Since-2021 window (64.5x) gives ₹33,135, a HOLD. Street median ₹36,004 at 60-75x.
  - Published on the turnaround reading and flagged. If the rule is meant only for loss or near-zero EPS, POWERINDIA should be redone to HOLD. Related case: APARINDS (SELL ₹7,910). Forward P/E was 3-11x in FY22-23 against 24-40x since. The turnaround rule was NOT applied (pre-break EPS ₹42-67). The since-Apr-2024 window gives ₹9,705, still a SELL, so the rating doesn't depend on the answer.
- **Question for GAM Research (MAZDOCK, 07-Dec): bear-case floor.** The house bear multiple (own 25th percentile × move = 5.5x, from 2021-22 when the stock traded below its cash) gives ₹190, below net cash of ~₹337/share. Should a bear value be floored at net cash, or something similar? The base is unaffected: SELL ₹890 (own 17.6x × defence move +12.75% = 20x, on EPS ~40% below consensus because P-75(I) wasn't signed by 30-Sep). It is still a SELL on the post-2024 window (₹1,940) and at the street's 35x on our EPS (₹1,560). **Question for GAM Research (ACC, 03-Dec):** the playbook has no rule for a target being merged on a fixed swap. ACC → Ambuja at 3.28 Ambuja shares per ACC share (appointed date 1-Jan-2026; SEBI no-objection 4-Jun; shareholder meetings 29-Sep-2026; tribunal sanction pending at the as-of date); ACC has traded 0-5% below 3.28 × Ambuja since the announcement. On the rule ACC is BUY ₹1,795 (own EV/EBITDA median 13.4x × cement move −24.3% → 10x), which needs Ambuja at ~₹547 vs our published Ambuja target ₹425; swap value on our Ambuja target is ₹1,394 (+15.8%, also BUY). Brokers still use ACC's own EV/EBITDA (5.5-8x; street median ₹1,341). Published on the rule with the swap value as a cross-check and flagged; if you want swap-ratio valuation as the primary for merger targets, Team B will redo ACC (and ORIENTCEM when it comes up). **Question for GAM Research (BHARTIARTL, 04-Dec):** SOTP segment multiples. Bharti's India business is valued on Bharti's own consolidated forward EV/EBITDA median since Apr-2021 (Indus stripped out: 8.57x) × telecom move −7.8% → 8x, giving SELL ₹1,495 (street median ₹2,400; brokers value India at ~12x). This matches how RELIANCE valued Jio (telecom peers' own history → 7x). The consolidated history still includes Airtel Africa, which trades lower and has no price history in our data, so it biases the multiple down. Broker-anchored 12x less the move (11x) gives ₹1,992 (HOLD), shown as a sensitivity row and flagged. If you prefer broker anchoring for segments whose own history can't be isolated, both BHARTIARTL and RELIANCE (Jio) should move together. Same issue in ADANIENT (SELL ₹1,830 vs street ₹3,787: ANIL 9.5x from renewable peers after a −46.9% move vs MOSL 20x; airports 14x vs 35x; MOSL multiples on our numbers give ₹3,477). Team B fetched GMRAIRPORT (Team A queue), WAAREEENER, PREMIERENE, SUZLON, INOXWIND, GMDCLTD screener.json as its peers. Also: Excel reads unpatched Screener schedules, so balance-sheet patches make Excel's DCF disagree with the report (JBMA used `otherTreasury` instead).
  - **Decision (GAM Research, 24-Nov): redo FORCEMOT.** Use the post-turnaround window: own one-year-forward P/E median **since 1-Apr-2024** (EPS before one-offs) × the auto-OEM peers' move against their own medians over the **same window** (HYUNDAI/BAJAJHFL same-window rule), nearest half-turn; keep the since-2021 median (9.8x) as a sensitivity row. Rebuild, rerun the four checks and republish on the same date (it replaces the event). Team A holds FORCEMOT off GitHub until then. Rule added to PLAYBOOK §7c (turnarounds).
  - **Decision (GAM Research, 1-Dec): regime breaks in a stock's own history are left for the method review** (SYNGENE, CONCORDBIO, ATGL, JBMA, AEGISLOG, POLYMED in part). Until then publish on the rule as written, show the post-break window as a sensitivity row, and flag it in the report. The FORCEMOT redo stands. **Done by Team B (01-Dec):** own median since 1-Apr-2024 19.0x × same-window peer move 0.936 = 18x → HOLD ₹17,620 (since-2021 9x/₹8,820 kept as a sensitivity row); all four checks pass; republished on 30-Sep-2026, single history event. Team A can release FORCEMOT to GitHub.
- (B, 09-Dec) **BDL published BUY ₹1,550 (+39.6%) vs street median ₹1,360 (nine brokers), regime break flagged per the 1-Dec rule.** Own forward P/E median since Apr-2021 45.2x × defence move +11.65% (HAL set) → 50.5x. Forward P/E was 20-26x in FY22-23 and 79x median since Apr-2024: the post-break window gives ₹2,230 and the pre-break window ₹860 (SELL), so the rating depends on the window. DCF ₹1,079.
- (B, 09-Dec) **ASTRAL published BUY ₹2,365 (+72.6%) vs street median ₹1,693.5 (8 notes), above every broker; stock-specific de-rating flagged (HAVELLS/BATAINDIA pattern).** Own forward P/E median since Apr-2021 77.0x × building-materials move −14.8% → 65.5x on Sep-28E EPS ₹36.1. Stock is 29.2% below its own five-year median vs peers −14.8%; last-12-months window gives ₹1,680 (46.5x), street 48-55x on our EPS ₹1,735-1,985, pipes sub-set (SUPREMEIND, FINPIPE) ₹2,005, DCF ₹1,004.
- (B, 09-Dec) **THERMAX published BUY ₹3,940 (+16.1%), one point above the BUY line; street median ₹4,250 (9 brokers).** Own forward P/E median since Apr-2021 55.2x (house grid, every 5th week) × capital-goods move −9.5% (BHEL set ex-Thermax; BHEL rejected as a peer for FY21 loss/FY24 trough) → 50x on Sep-28E EPS ₹78.75. On all weekly closes the median is 54.5x → 49.5x → ₹3,900 (+15.0%, HOLD), so the rating hinges on the sampling grid; GAM Research may want a rule for borderline cases. Post-Apr-2024 window ₹4,685; DCF ₹1,760.
- (B, 10-Dec) **KEI published HOLD ₹4,625 (+3.8%), below every broker (seven post-Q1 targets ₹5,700-6,630, median ₹6,150).** Own forward P/E median since Apr-2021 32.1x × APARINDS cables/appliances move −7.9% → 29.5x on Sep-28E EPS ₹156.85; brokers use 40-45x FY28E (₹6,275-7,060 on our EPS). Own history mixes 10-26x (FY22-23) with 21-49x since Apr-2023: post-break window 31.5x → ₹4,940, flagged per the 1-Dec rule. Cables-only set 42x (Apar +105% re-rating dominates a three-name median). DCF ₹1,992.
- (B, 10-Dec) **AIAENG published SELL ₹3,560 (−8.0%) vs street median ₹4,823 (six brokers; only Nomura Reduce ₹3,568 is close).** No listed close peer: base = BHEL capital-goods set (all six usable; TEGA listed Dec-2021 and loss-making in Q1FY27 after Molycop; exporter group TIMKEN/SKFINDIA/SCHAEFFLER/GRINDWELL/ELGIEQUIP/BHARATFORG mostly unusable, sensitivity rows −8.2%/−17.5%). Own forward P/E median since Apr-2021 25.2x × move −2.45% → 24.5x on Sep-28E EPS ₹145.2. FY23 EPS jumped 70%: since-Apr-2023 window 27.5x → ₹3,995 (HOLD), flagged per the 1-Dec rule. Street 35x on our EPS ₹5,085; DCF ₹2,195.
- (B, 10-Dec) **COCHINSHIP published HOLD ₹1,410 (+7.2%) vs street median ₹1,590 (five brokers, Kotak Sell ₹860 to SMIFS Buy ₹2,555).** Own forward P/E median since Apr-2021 49.6x with FY23 trough dates removed (24.0x if kept → ₹680 SELL) × full HAL defence set move +12.7% (CSL is not in it) → 56x on Sep-28E EPS ₹25.3 (our EPS flat FY27-29E, ~30% below ICICI Direct/Kotak: other income normalises, debt-funded capex). Post-Apr-2024 window also 56x. Shipyard-only move (MAZDOCK, GRSE −11.7%) gives 44x → ₹1,110 SELL; flagged. **Bear ₹180 (−86%) at 10.5x from the 2022-23 5-10x period, and DCF ₹190 (negative FCF through the expansion): same bear-floor question as MAZDOCK.**
- (B, 10-Dec) **SHYAMMETL published SELL ₹855 (−19.7%) vs street median ₹1,120 (seven dated targets, six Buy); governance flag RED.** EV/EBITDA (street method): own forward median since 1-Oct-2021 (IPO months skipped) 7.06x × steel move +1.0% (JSWSTEEL set) → 7x on Sep-28E EBITDA ₹3,564 cr, less net debt and minorities at book (₹834 cr). P/E cross-check ₹809, DCF ₹1,076. Governance: ED provisional attachment of ₹152 cr (Apr-2026, auditor emphasis of matter), ₹2,660 cr FY26 loans to promoter-group companies. Team B fetched GPIL screener.json as a mid-cap steel peer (sensitivity only).
- (B, 10-Dec) **KIRLOSENG published SELL ₹1,150 (−50.1%) vs street median ₹2,615 (four dated brokers, three Buy).** Street SOTP method (MOSL: core 35x, KFD 12x, Arka 1.3x book): standalone 17.5x Sep-28E EPS ₹50.4 (own median 18.2x × BHEL-set move −2.5%) + KFD at pump peers 31x + Arka 0.8x book (residual income; ROE 2-6%). Gap is both multiple and EPS: our standalone EPS ₹45.7 FY28E vs MOSL ₹61 (we do not assume new capacity fills by FY29). Forward P/E 10-18x FY22-24 vs 25-46x since: post-Apr-2024 window 31.5x → ₹1,850 (still SELL); street 35x on our EPS ₹2,030. Team B fetched KIRLOSBROS and SHAKTIPUMP screener.json as pump peers.
- (B, 10-Dec) **HONAUT published BUY ₹55,910 (+67.1%) vs street median ₹39,185 (two May-2026 notes: JM Buy ₹44,000, Antique Hold ₹34,369), above both; stock-specific de-rating (HAVELLS/ASTRAL pattern).** Own forward P/E median since Apr-2021 67.5x × BHEL-set move −2.5% → 66x on Sep-28E EPS ₹847.5; forward P/E fell from ~85x (FY22) to ~45x as EPS stalled. Since-Apr-2024 window 50.5x → ~₹42,800 (BUY); last 12 months 44.5x → ~₹37,700 (HOLD); DCF ₹20,570.
- (B, 10-Dec) **SCHNEIDER published HOLD ₹1,305 (+8.4%) vs street median ₹1,437.5 (Goldman DCF ₹1,475, Ambit ₹1,400; both Buy). Turnaround rule (24-Nov) applied as in GVT&D:** losses FY15-21, FY22 EPS ₹1.16; own window from 1-Apr-2023 87.7x × BHEL-set same-window move −4.75% → 83.5x on Sep-28E EPS ₹15.6. Since-2021 median 36x → ₹560 (SELL) shown as sensitivity. Our FY28E EPS ₹13.5 vs ~₹33 implied by Goldman (45x FY28E). DCF ₹330.
- (B, 10-Dec) **SYRMA published SELL ₹1,125 (−36.9%) vs street median ₹1,570 (four post-Q1 notes; JPMorgan Sell ₹1,300 and Kotak Sell ₹1,450 unverified).** Listed Aug-2022: own forward P/E since 1-Dec-2022 36.9x × same-window move of the EMS-widened set (PGEL, HAVELLS, BLUESTARCO, WHIRLPOOL, POLYCAB) −10.8% → 33x on Sep-28E EPS ₹34.0 (FY28E EPS inside the brokers ₹29.9-32.3 range). Stock rose ~21% in September to 61x FY28E, above every target; 12-month window gives ~₹1,175, so the SELL does not depend on the window.
- (B, 10-Dec) **RRKABEL published SELL ₹2,205 (−12.5%) vs street median ₹2,890 (six current targets).** Listed Sep-2023: own forward P/E since 1-Jan-2024 27.45x × same-window move of the KEI/APARINDS cables set −12.6% → 24x on Sep-28E EPS ₹91.9 (our EPS near the top of the street, so the gap is the multiple: brokers use 35-40x). Every own-history window lands below the price (12 months ₹1,840, since listing ₹2,390); cables-only set ₹2,710.
- (B, 10-Dec) **GRSE published SELL ₹1,000 (−54.2%) vs street median ₹2,990 (five views; Elara Sell ₹2,230 lowest).** Own forward P/E median since Apr-2021 17.7x × HAL-set move +12.75% → 20x on Sep-28E EPS ₹49.8. Gap is mostly EPS: FY28E ₹52.4 vs ICICI Direct ₹81.3 / HDFC Sec ₹88.0, because the Jun-2026 order book (₹13,596 cr) was a ten-year low and the ~₹33,000 cr NGC corvette order was unsigned at 30-Sep (signed 2-Nov-2026, after as-of, not used). Regime break flagged: post-Apr-2024 window 33.5x → ₹1,670 (still SELL); street 35.5x on our EPS ₹1,770. Bear ₹420 sits above net cash (~₹292-338/share), unlike MAZDOCK.
- (B, 10-Dec) **DATAPATTNS published SELL ₹3,750 (−12.5%) vs street median ₹4,290 (six targets).** Listed Dec-2021: own forward P/E since 1-Apr-2022 49.9x × same-window move of the full HAL defence set +5.8% → 53x on Sep-28E EPS ₹70.8 (~17% below street FY28E: margin 37% vs street ~40%). Street 52x on street EPS gives ₹4,055, also below the price; post-break windows ₹3,430-3,505. DCF ₹1,050 (working capital 96% of revenue).
- (B, 10-Dec) **KAYNES published BUY ₹4,385 (+25.2%) vs street median ₹3,972 (14 post-Q1 targets, ten from a press round-up); governance and earnings momentum RED; stock-specific de-rating (HAVELLS pattern).** Listed Nov-2022: own forward P/E since 1-Dec-2022 64.5x × SYRMA EMS-widened set same-window move −10.8% → 57.5x on Sep-28E EPS ₹76.2, which is 24-51% below brokers FY28E. The stock de-rated after the Dec-2025 disclosure questions (own move −42%; §7c keeps it out of the base: 37.5x → ₹2,860, SELL). Street 40-45x on our EPS ₹3,050-3,430 (below price); DCF ₹411. KAYNES.patch.js restores as-reported Q2FY26 and Q1FY27 (Screener back-filled restated figures from the post-as-of Q2FY27 filing).
- (B, 10-Dec) **HBLENGINE published SELL ₹525 (−33.9%); no standing broker coverage at 30-Sep (Ventura Buy ₹668, May-2025, stale).** P/E (convention of every group HBL fits): own forward median since Apr-2021 19.4x × full HAL defence set move +12.7% → 22x on Sep-28E EPS ₹23.9; defence chosen because HBL sits in the BSE India Defence index; railway set (₹440), batteries (₹480) and combined (₹515) as sensitivity rows; KERNEX excluded (FY22-24 losses; Team B fetched its screener.json). EPS falls from FY26 peak ₹29.4 (Kavach margin 58% → 31%). Regime break flagged; SELL in every window tested (₹490-560). Turnaround rule judged not to apply (FY22-23 EPS ₹3.4-3.6 was a normal battery business, not near-zero).
- (B, 10-Dec) **EMMVEE published SELL ₹230 (−27.2%) vs street median ₹337 (six brokers, five Buy/Add).** Listed 18-Nov-2025: EV/EBITDA (street method) own forward median since listing 6.2x × same-window move of the WAAREEENER/PREMIERENE widened set −7.4% → 5.5x on Sep-28E EBITDA ₹3,432 cr less ₹3,007 cr net debt. Every own-history window and peer sub-set gives ₹200-250; only the street 7.5-9x on our EBITDA reaches ₹330-400. Team B fetched VIKRAMSOLR and SAATVIKGL screener.json (sensitivity only: their windows sit inside IPO-premium months).
- (B, 10-Dec) **JYOTICNC published BUY ₹1,430 (+37.5%) vs street median ₹980 (four standing notes, all below the price), above every broker; governance RED (French judicial investigation of Huron from 11-Apr-2026, auditor emphasis of matter; 20.9% promoter pledge). Strongest case yet of the de-rating pattern (HAVELLS/KAYNES).** Listed Jan-2024: own forward P/E since 1-May-2024 64.8x (window dominated by FY25-26 at 64-77x on EPS that later disappointed) × BHEL-set same-window move −5.67% → 61x on Sep-28E EPS ₹23.4 (~20% below street); brokers 34-39x FY28E. Since the Huron news (13-Apr-2026) own median 37.3x → 33.5x → ₹785 (SELL); street 39x on our EPS ₹915; EV/EBITDA ₹978; DCF ₹146 (working capital 89% of revenue). GAM Research may want to settle the stock-specific de-rating rule before more of these publish as BUYs.
- (B, 10-Dec) **TIMKEN published BUY ₹3,680 (+17.3%), marginal; street median ₹4,207 (three brokers).** Own forward P/E median since Apr-2021 52.3x on EPS before the FY25 one-off (tax pricing agreement + tax reversal, ₹7.66/share) × move of SCHAEFFLER + BHEL capital-goods six −9.0% → 47.5x on Sep-28E EPS ₹77.4. On reported EPS 44.5x → ₹3,445 (+10%, HOLD); flagged. **Engine request (Team A): `forwardSeries`/`forwardMedian` return NaN for Screener periods labelled "(S)"** (consolidated pages that show standalone years before a recent consolidation; TIMKEN after the Dec-2025 GGB purchase, SCHAEFFLER). TIMKEN only had 37 points after Apr-2023; TIMKEN.ctx.js recomputes and TIMKEN.patch.js strips the labels. This is why AIAENG/HONAUT/JYOTICNC excluded TIMKEN as "P/E series broken". Also `asof-peers` reads only March years, so Dec year-end peers show blank revenue/margin/ROE. Team B fetched NRBBEARING screener.json.
- (B, 10-Dec) **CARBORUNIV published HOLD ₹1,205 (−3.8%, just above the SELL line) vs street median ₹1,072 (only PL found: Hold, segment P/E ~34x).** Own forward P/E median since Apr-2021 44.8x on EPS before exceptionals (VAW Russia impairment FY25, Awuko wind-down and Foskor write-down FY26) × move of GRINDWELL + BHEL capital-goods six −9.5% → 40.5x on Sep-28E EPS ₹29.8. Reported-EPS median gives ₹1,115 (SELL); GRINDWELL alone ₹1,090 (SELL); PL segment multiples on our numbers ₹1,005. Minorities patched (owners basis).
- (B, 10-Dec) **FINCABLES published SELL ₹850 (−41.4%) vs street median ₹1,452 (Geojit Accumulate ₹1,494, Jefferies Buy ₹1,410); governance RED (Chhabria cross-holding litigation).** Street SOTP on standalone: core 12.5x Sep-28E core EPS ₹54.9 (own core forward median 14.0x, price less FIL stake ÷ EPS less FIL dividend, × KEI/RRKABEL cables set move −9.8%) + Finolex Industries stake at market less 20% (§7c; brokers use 40%) = ₹159/share; carried as implied 14.45x (KIRLOSENG precedent). Street method on our EPS (24x core, 40% stake discount) gives ₹1,440, about the price; since-Apr-2023 window ₹1,150. **For Team A: data/raw/FINCABLES/screener.json is now STANDALONE** (consolidated copy in research/screener-consolidated.json). Published snapshots are unchanged, but if HFCL or TEJASNET are rebuilt their four-name telecom-equipment/cables move shifts from ~+12% to ~+9.4%; point their ctx at research/screener-consolidated.json (ONGC precedent). KEI/RRKABEL/POLYCAB/APARINDS base medians are unaffected. Financials tracker: consolidated copies fetched for FINCABLES and KIRLOSENG (also BDL, HONAUT, SCHNEIDER, GRSE, DATAPATTNS, which have no consolidated accounts).
- (B, 11-Dec) **BEML published HOLD ₹2,060 (+3.4%) vs street median ₹2,660 (four views, all Buy/Accumulate).** Own forward P/E median since Apr-2021 33.4x with FY26 trough dates removed (EPS ₹17.0 vs ₹35.1; one-time provisions sat in operating costs, not exceptionals) × full HAL defence set move +12.7% → 37.5x on Sep-28E EPS ₹55.0 (25-30% below street FY28E). Post-break window 36x → ₹1,980; pre-break and rail-set rows give SELL. DCF ₹120 (working capital 51% of revenue); fadeGrowthTo set at 8% (justified on ~4% FY15-26 revenue CAGR). Team B fetched TITAGARH, JWL, ACE screener.json.
- (B, 11-Dec) **TRITURBINE published BUY ₹625 (+15.9%), one point above the BUY line; street median ₹660 (four brokers).** Own forward P/E median since Apr-2021 36.9x (no trough years; FY22 GE settlement gain stripped, median unchanged) × BHEL-set move ex-Triveni +4.56% → 38.5x on Sep-28E EPS ₹16.2. Note the BHEL capital-goods set median swings with the excluded name: the two middle values are −9.5% and +4.56%, so reports excluding a top-half name (THERMAX) get −9.5% and those excluding a bottom-half name (TRITURBINE) get +4.56%; GAM Research may want a fixed set median. Regime break flagged: pre-Apr-2023 27.7x vs 47.0x since; post-break window ₹795, pre-break ₹470 (SELL). DCF ₹383.
- (B, 11-Dec) **USHAMART published HOLD ₹510 (+2.3%) vs street median ₹607 (PL Buy ₹594, Anand Rathi Buy ₹620).** Own forward P/E median since Apr-2021 20.8x on EPS before one-offs × move of BHARATWIRE + the WELCORP steel-pipes set (widened: only one usable wire-rope peer) +9.4% → 23x on Sep-28E EPS ₹22.2. Regime break flagged (≈4x forward in 2021 to 20x+ from 2023): post-Apr-2023 window ₹530, still HOLD. Bear ₹180 (−64%) from a 25th percentile set in the 2021-22 pre-re-rating years. Team B fetched BHARATWIRE screener.json (standalone).
- (B, 11-Dec) **ELGIEQUIP published HOLD ₹685 (+12.5%) vs street median ₹689 (ICICI Direct Buy ₹740, PL Accumulate ₹638).** Own forward P/E median since Apr-2021 37.6x on EPS before one-offs (FY23 Pattons US property gain etc.) × move of INGERRAND + KIRLPNU + BHEL capital-goods six −4.87% → 36x on Sep-28E EPS ₹18.96. Four rows give BUY (post-Apr-2023 window ₹710, no sector move, set with pump makers, ICICI 40x); none SELL. Team B fetched INGERRAND, KIRLPNU (standalone), KSB screener.json.
- (B, 11-Dec) **JINDALSAW published SELL ₹180 (−35.2%) vs street median ₹280 (three brokers, no post-Q1 note).** EV/EBITDA, the street method for Jindal Saw (Elara 6.5x FY28E; WELCORP used P/E because its own brokers do): own forward median since Apr-2021 5.6x × WELCORP pipes-set EV/EBITDA move +5.5% → 6x on Sep-28E EBITDA ₹2,672 cr, less net debt ₹4,502 cr and minorities. P/E cross-check ₹138, DCF ₹147. Our FY28E EBITDA ₹2,526 cr vs Arihant ₹3,664 cr. Regime break flagged: since Apr-2025 (EBITDA falling) median 8.6x → ₹365.
- (B, 11-Dec) **ZENTEC published BUY ₹2,055 (+28.0%) vs street median ₹1,850 (five brokers, 30-40x).** Turnaround rule (24-Nov) applied as in SCHNEIDER: EPS ₹0.39/₹0.25 in FY21-22 then ₹5.4-31.0; own window from 1-Apr-2023 45.8x × HAL-set same-window move −4.7% → 43.5x on Sep-28E EPS ₹47.2 (our EPS ~20% below street). Since-2021 median with five-year move gives ₹2,075; street 33.5x on its EPS ~₹1,800. DCF ₹956.
- (B, 23-Nov) SOTP parts can only be segment metric × multiple (no P/E-on-PAT part; scenarios only change per-segment inputs); EXIDEIND computes parts in its ctx. Net cash includes strategic stakes (HDFC Life, subsidiaries). No segment-EBIT model (CRAFTSMAN reports EBIT only). Interest isn't linked to the debt path and the summary tables have no interest row; forecast ROCE is effectively pre-tax ROE.
- (B, 23-Nov) Screener data quirks for recent listings (ATHERENERG): standalone years labelled "Mar 2024 (S)" in tables but "Mar 2024" in schedules (capex/cash blank unless patched); cash-flow rows one year late; a missing quarter. No forward EV/Sales routine; ESOP array only for segment models; the cover's implied P/E row shows for loss-makers.

## Team A queue (220 companies)

### Financial Services (82)

- A01 · queued · HDFCBANK, ICICIBANK, SBIN, LICI, KOTAKBANK
- A02 · queued · AXISBANK, BAJAJFINSV, SBILIFE, PNB, UNIONBANK
- A03 · queued · JIOFIN, ICICIAMC, TATACAP, BAJAJHLDNG, BANKBARODA
- A04 · queued · GROWW, INDIANB, HDFCLIFE, CANBK, PFC
- A05 · queued · PAYTM, IRFC, HDFCAMC, FEDERALBNK, IDBI
- A06 · queued · ICICIGI, RECLTD, MCX, AUBANK, INDUSINDBK
- A07 · queued · IDFCFIRSTB, ICICILIFE, BANKINDIA, MAHABANK, NAM-INDIA
- A08 · queued · MOTILALOFS, IOB, GICRE, RBLBANK, YESBANK
- A09 · queued · POLICYBZR, PIRAMALFIN, AIIL, MFSL, 360ONE
- A10 · queued · ANANDRATHI, CRISIL, STARHEALTH, NUVAMA, HUDCO
- A11 · queued · PNBHOUSING, IREDA, TATAINVEST, MANAPPURAM, UCOBANK
- A12 · queued · LICHSGFIN, NIACL, CENTRALBK, ANGELONE, ABSLAMC
- A13 · queued · BANDHANBNK, CHOLAHLDNG, IIFL, CGCL, CUB
- A14 · queued · AADHARHFC, PINELABS, CREDITACC, CAMS, IFCI
- A15 · queued · CHOICEIN, KFINTECH, FIVESTAR, SAMMAANCAP, J&KBANK
- A16 · queued · UTIAMC, HOMEFIRST, JMFINANCIL, APTUS, CANFINHOME
- A17 · queued · IEX, AAVAS

### Healthcare (34)

- A18 · published (A, 23-Nov-2026) · SUNPHARMA published (HOLD, 1,800), DIVISLAB published (SELL, 8,710), TORNTPHARM published (SELL, 4,260), ZYDUSLIFE published (SELL, 950), CIPLA published (BUY, 1,670)
- A19 · published (A, 23-Nov-2026) · LAURUSLABS published (SELL, 1,150), DRREDDY published (HOLD, 1,200), MANKIND published (BUY, 3,490), AUROPHARMA published (HOLD, 1,660), LUPIN published (HOLD, 1,950)
- A20 · published (A, 24-Nov-2026) · GLENMARK published (SELL, 1,780), ALKEM published (BUY, 6,720), ABBOTINDIA published (BUY, 36,210), BIOCON published (BUY, 490), IPCALAB published (HOLD, 2,130)
- A21 · published (A, 24-Nov-2026) · GLAND published (HOLD, 2,990), ANTHEM published (BUY, 990), AJANTPHARM published (SELL, 3,400), GLAXO published (BUY, 3,320), EMCURE published (HOLD, 2,170)
- A22 · published (A, 25-Nov-2026) · LALPATHLAB published (HOLD, 2,200), SAILIFE published (SELL, 1,250), WOCKPHARMA published (HOLD, 2,170), ACUTAAS published (SELL, 2,280), PPLPHARMA published (BUY, 280)
- A23 · published (A, 25-Nov-2026) · NEULANDLAB published (SELL, 12,420), GRANULES published (SELL, 710), COHANCE published (SELL, 310), CAPLIPOINT published (SELL, 2,090), NATCOPHARM published (SELL, 600)
- A24 · published (A, 26-Nov-2026) · ONESOURCE published (BUY, 1,840), SYNGENE published (BUY, 730), POLYMED published (BUY, 2,120), CONCORDBIO published (BUY, 2,440)

### Fast Moving Consumer Goods (26)

- A25 · published (A, 1-Dec-2026) · HINDUNILVR published (HOLD, 2,100), ITC published (HOLD, 270), NESTLEIND published (SELL, 1,150), VBL published (SELL, 380), BRITANNIA published (HOLD, 4,660)
- A26 · published (A, 1-Dec-2026) · MARICO published (SELL, 630), TATACONSUM published (HOLD, 1,060), UNITDSPR published (SELL, 1,180), GODREJCP published (BUY, 1,050), DABUR published (BUY, 530)
- A27 · published (A, 1-Dec-2026) · RADICO published (SELL, 3,100), COLPAL published (HOLD, 1,720), PATANJALI published (BUY, 480), UBL published (BUY, 1,810), GODFRYPHLP published (SELL, 680)
- A28 · published (A, 3-Dec-2026) · GILLETTE published (HOLD, 7,340), AWL published (BUY, 225), ABDL published (SELL, 590), EMAMILTD published (HOLD, 430), ZYDUSWELL published (SELL, 420)
- A29 · published (A, 7-Dec-2026) · HONASA published (SELL, 310), BALRAMCHIN published (BUY, 845), LTFOODS published (SELL, 220), CCL published (SELL, 890), DOMS published (BUY, 2,720)
- A30 · published (A, 8-Dec-2026) · EIDPARRY published (BUY, 840)

### Information Technology (18)

- A31 · published (A, 10-Dec-2026) · LTM published (BUY, 5,100), PERSISTENT published (SELL, 4,260), COFORGE published (SELL, 1,650), OFSS published (SELL, 5,530), MPHASIS published (HOLD, 2,260)
- A32 · in progress (A, 10-Dec-2026) · LTTS published (BUY, 3,720), HEXT published (HOLD, 520), IKS published (HOLD, 1,790), TATATECH published (SELL, 610); NETWEB not started
- A33 · queued · TATAELXSI, SAGILITY, AFFLE, KPITTECH, CYIENT
- A34 · queued · ZENSARTECH, BSOFT, INTELLECT

### Power (17)

- A35 · queued · ADANIPOWER, NTPC, POWERGRID, ADANIGREEN, ADANIENSOL
- A36 · queued · TATAPOWER, JSWENERGY, NHPC, NTPCGREEN, TORNTPOWER
- A37 · queued · NLCINDIA, ACMESOLAR, SJVN, CESC, NAVA
- A38 · queued · JPPOWER, RPOWER

### Construction (13)

- A39 · queued · LT, RVNL, KPIL, CEMPRO, IRB
- A40 · queued · NBCC, ENGINERSIN, TECHNOE, IRCON, RITES
- A41 · queued · KEC, AFCONS, NCC

### Services (11)

- A42 · queued · ADANIPORTS, INDIGO, GMRAIRPORT, JSWINFRA, CONCOR
- A43 · queued · REDINGTON, DELHIVERY, GESHIP, FSL, ECLERX
- A44 · queued · IGIL

### Realty (11)

- A45 · queued · DLF, LODHA, PHOENIXLTD, PRESTIGE, OBEROIRLTY
- A46 · queued · GODREJPROP, BRIGADE, ANANTRAJ, SOBHA, ABREL
- A47 · queued · SIGNATURE

### Textiles (5)

- A48 · queued · PAGEIND, KPRMILL, WELSPUNLIV, VTL, TRIDENT

### Media Entertainment & Publication (3)

- A49 · queued · SUNTV, PFOCUS, PVRINOX

## Team B queue (220 companies)

### Capital Goods (63)

- B01 · claimed (B, 04-Dec-2026) · HAL published (HOLD, 4,490), BEL published (SELL, 310), TMCV published (HOLD, 455), BHEL published (HOLD, 420), ABB (blocked: December year-end)
- B02 · claimed (B, 04-Dec-2026) · CGPOWER published (HOLD, 820), CUMMINSIND published (SELL, 3,010), POWERINDIA published (SELL, 28,255), SIEMENS published (HOLD, 4,135), POLYCAB published (SELL, 7,225)
- B03 · claimed (B, 07-Dec-2026) · ENRIN (blocked: September year-end), GVT&D published (SELL, 3,265), ASHOKLEY published (HOLD, 155), MAZDOCK published (SELL, 890), WAAREEENER published (BUY, 3,350)
- B04 · claimed (B, 07-Dec-2026) · WELCORP published (SELL, 1,285), APARINDS published (SELL, 7,910), APLAPOLLO published (BUY, 3,060), SUZLON published (BUY, 69), CPPLUS published (SELL, 2,470)
- B05 · published (B, 09-Dec-2026) · SUPREMEIND published (SELL, 3,035), PREMIERENE published (BUY, 1,050), PTCIL published (HOLD, 24,140), BDL published (BUY, 1,550), ASTRAL published (BUY, 2,365)
- B06 · published (B, 10-Dec-2026) · THERMAX published (BUY, 3,940), KEI published (HOLD, 4,625), AIAENG published (SELL, 3,560), SHYAMMETL published (SELL, 855), COCHINSHIP published (HOLD, 1,410)
- B07 · published (B, 10-Dec-2026) · ESCORTS published (BUY, 3,390), HONAUT published (BUY, 55,910), SYRMA published (SELL, 1,125), KIRLOSENG published (SELL, 1,150), SCHNEIDER published (HOLD, 1,305)
- B08 · published (B, 10-Dec-2026) · RRKABEL published (SELL, 2,205), KAYNES published (BUY, 4,385), GRSE published (SELL, 1,000), DATAPATTNS published (SELL, 3,750), HBLENGINE published (SELL, 525)
- B09 · published (B, 10-Dec-2026) · TIMKEN published (BUY, 3,680), JYOTICNC published (BUY, 1,430), CARBORUNIV published (HOLD, 1,205), FINCABLES published (SELL, 850), EMMVEE published (SELL, 230)
- B10 · published (B, 11-Dec-2026) · ELGIEQUIP published (HOLD, 685), BEML published (HOLD, 2,060), JINDALSAW published (SELL, 180), TRITURBINE published (BUY, 625), USHAMART published (HOLD, 510)
- B11 · claimed (B, 11-Dec-2026) · ZENTEC published (BUY, 2,055), GRAPHITE, GPIL, GALLANTT, KIRLOSBROS
- B12 · queued · ACE, INOXWIND, ELECON, TARIL, TITAGARH
- B13 · queued · JWL, RHIM, HEGAM

### Other / not in Nifty 500 list (36)

- B14 · queued · 3MINDIA, TVSHLTD, PGHH, GRINDWELL, GUJENERGY
- B15 · queued · THELEELA, CHALET, ERIS, DCMSHRIRAM, TRAVELFOOD
- B16 · queued · JUBLPHARMA, 544467, INDGN, JSWDULUX, JSWHL
- B17 · queued · MANYAVAR, BIKAJI, BLUEDART, FINPIPE, ABLBL
- B18 · queued · CELLO, BBTC, MAHSEAMLES, MEDPLUS, EMBDL
- B19 · queued · SONATSOFTW, JYOTHYLAB, NEWGEN, SAPPHIRE, JKLAKSHMI
- B20 · queued · CERA, RCF, ABFRL, LATENTVIEW, MAPMYINDIA
- B21 · queued · ALOKINDS

### Automobile and Auto Components (31)

- B22 · published (B, 23-Nov-2026) · MOTHERSON published (SELL, 131), HYUNDAI published (HOLD, 2,160), BOSCHLTD published (SELL, 35,800), TMPV published (BUY, 380), BHARATFORG published (HOLD, 2,070)
- B23 · published except SCHAEFFLER (B, 23-Nov-2026) · UNOMINDA published (HOLD, 1,180), SCHAEFFLER (blocked: December year-end, waits for engine support), ATHERENERG published (SELL, 1,010), MRF published (BUY, 1,46,570), SONACOMS published (SELL, 760)
- B24 · published (B, 23-Nov-2026) · BALKRISIND published (HOLD, 2,430), TIINDIA published (BUY, 3,680), ENDURANCE published (HOLD, 2,770), EXIDEIND published (HOLD, 400), CRAFTSMAN published (SELL, 8,580)
- B25 · published (B, 23-Nov-2026) · APOLLOTYRE published (BUY, 540), ZFCVINDIA published (HOLD, 2,590), GABRIEL published (HOLD, 1,290), MSUMI published (BUY, 54), ASAHIINDIA published (SELL, 810)
- B26 · claimed (B, 23-Nov-2026; FORCEMOT, BELRISE, TENNIND now; OLAELEC, MINDACORP later) · FORCEMOT published (HOLD, 17,620; redone 01-Dec per the 24-Nov decision, replaces SELL 8,810), BELRISE published (SELL, 225), TENNIND published (BUY, 620), OLAELEC published (SELL, 35), MINDACORP published (SELL, 650)
- B27 · published except CIEINDIA (B, 24-Nov-2026) · CIEINDIA (blocked: December year-end, waits for engine support), ARE&M published (BUY, 1,030), CEATLTD published (HOLD, 3,340), JBMA published (BUY, 760), RKFORGE published (SELL, 330)
- B28 · published (B, 24-Nov-2026) · OLECTRA published (BUY, 1,960)

### Consumer Services (21)

- B29 · claimed (B, 24-Nov-2026; ETERNAL, DMART, INDHOTEL in progress; TRENT, LENSKART later) · ETERNAL published (HOLD, 360), DMART published (HOLD, 4,040), TRENT published (SELL, 2,410), INDHOTEL published (SELL, 540), LENSKART published (SELL, 570)
- B30 · claimed (B, 24-Nov-2026) · MEESHO published (SELL, 205), NYKAA published (HOLD, 365), NAUKRI published (HOLD, 1,270), VMM published (BUY, 120), IRCTC published (BUY, 650)
- B31 · published (B, 24-Nov-2026) · PWL published (BUY, 150), ITCHOTELS published (BUY, 205), JUBLFOOD published (BUY, 605), URBANCO published (SELL, 135), EIHOTEL published (HOLD, 315)
- B32 · published (B, 25-Nov-2026) · TBOTEK published (HOLD, 1,840), DEVYANI published (BUY, 170), INDIAMART published (BUY, 2,480), BLS published (HOLD, 250), LEMONTREE published (BUY, 140)
- B33 · published (B, 25-Nov-2026) · FIRSTCRY published (BUY, 230)

### Oil Gas & Consumable Fuels (17)

- B34 · claimed (B, 25-Nov-2026) · RELIANCE published (HOLD, 1,200), ONGC published (SELL, 205), COALINDIA published (HOLD, 430), IOC published (SELL, 110), BPCL published (HOLD, 295)
- B35 · claimed (B, 26-Nov-2026) · GAIL (built, held: Excel patch engine fix needed), OIL published (HOLD, 470), HINDPETRO published (SELL, 305), ATGL published (BUY, 1,040), AEGISLOG published (SELL, 600)
- B36 · published (B, 26-Nov-2026) · PETRONET published (SELL, 250), MRPL published (SELL, 85), AEGISVOPAK published (HOLD, 285), CHENNPETRO published (SELL, 760), IGL published (BUY, 230)
- B37 · published except CASTROLIND (B, 01-Dec-2026) · CASTROLIND (blocked: December year-end), MGL published (HOLD, 1,110)

### Metals & Mining (17)

- B38 · claimed (B, 01-Dec-2026) · ADANIENT published (SELL, 1,830), JSWSTEEL published (HOLD, 1,320), HINDZINC published (HOLD, 555), TATASTEEL published (HOLD, 185), HINDALCO published (SELL, 755)
- B39 · claimed (B, 01-Dec-2026) · VAML (built, held: Excel patch engine fix needed), JINDALSTEL published (HOLD, 1,105), LLOYDSME published (SELL, 1,565), SAIL published (SELL, 165), NMDC published (HOLD, 73)
- B40 · claimed (B, 01-Dec-2026) · JSL published (HOLD, 755), NATIONALUM published (SELL, 280), HINDCOPPER published (SELL, 425), SARDAEN published (SELL, 400), GMDCLTD published (SELL, 330)
- B41 · claimed (B, 01-Dec-2026) · NSLNISP published (HOLD, 46), GRAVITA published (SELL, 1,340)

### Consumer Durables (12)

- B42 · claimed (B, 02-Dec-2026) · TITAN published (SELL, 3,580), LGEINDIA published (SELL, 1,555), DIXON published (BUY, 20,630), HAVELLS published (BUY, 1,815), VOLTAS published (BUY, 1,530)
- B43 · claimed (B, 03-Dec-2026) · BLUESTARCO published (SELL, 830), AMBER published (BUY, 10,255), KAJARIACER published (BUY, 1,640), PGEL published (SELL, 270), CROMPTON published (BUY, 415)
- B44 · claimed (B, 03-Dec-2026) · WHIRLPOOL published (BUY, 1,780), BATAINDIA published (BUY, 1,085)

### Construction Materials (11)

- B45 · claimed (B, 03-Dec-2026) · ULTRACEMCO published (HOLD, 11,140), GRASIM published (HOLD, 3,340), AMBUJACEM published (HOLD, 425), SHREECEM published (BUY, 28,340), JKCEMENT published (SELL, 4,400)
- B46 · claimed (B, 03-Dec-2026) · DALBHARAT published (HOLD, 1,710), ACC published (BUY, 1,795), RAMCOCEM published (BUY, 1,060), JSWCEMENT published (HOLD, 123), NUVOCO published (HOLD, 355)
- B47 · claimed (B, 03-Dec-2026) · INDIACEM published (BUY, 440)

### Telecommunication (8)

- B48 · claimed (B, 03-Dec-2026) · BHARTIARTL published (SELL, 1,495), IDEA published (HOLD, 14), INDUSTOWER published (HOLD, 360), BHARTIHEXA published (BUY, 1,832), TATACOMM published (HOLD, 1,900)
- B49 · claimed (B, 04-Dec-2026) · HFCL published (BUY, 320), RAILTEL published (BUY, 370), TEJASNET published (HOLD, 465)

### Chemicals (4)

- B50 · claimed (B, 04-Dec-2026) · AETHER published (SELL, 970), JUBLINGREA published (HOLD, 625), CLEAN published (BUY, 1,265), SWANCORP published (BUY, 400)
