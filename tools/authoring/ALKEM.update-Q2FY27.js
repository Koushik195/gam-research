// Alkem Laboratories Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 results and call).
// Writes data/raw/ALKEM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/ALKEM.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js ALKEM && node tools/authoring/ALKEM.update-Q2FY27.js && node src/model.js ALKEM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ALKEM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ALKEM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`ALKEM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 13-Nov-2026 close). The NSE copy of the call transcript (filed 18-Nov-2026) could not be
// downloaded (no response to an automated request); call commentary is taken from a results-day call summary and the
// call is cited by its date (12-Nov-2026, 16:30 IST, hosted by Motilal Oswal).
const SRC = {
  pr: { t: 'Alkem press release and Q2FY27 results presentation, 12-Nov-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=30a586a3-54db-4646-bb0d-9ddddce8aa04.pdf' },
  call: { t: 'Alkem Q2FY27 earnings call, 12-Nov-2026 16:30 IST (audio on alkemlabs.com), as summarised by CompoundingAI/Cofacto on 12-Nov-2026', url: 'https://compoundingai.in/market-news/alkem-q2-fy27-earnings-call' },
  scr: { t: 'Screener.in quarterly results (consolidated) and price series', url: 'https://www.screener.in/company/ALKEM/consolidated/' },
  brk: { t: 'Post-results broker targets: Motilal Oswal (Neutral, 12-Nov-2026), ICICI Securities (Buy, 13-Nov-2026), via Trendlyne research-report listing', url: 'https://trendlyne.com/research-reports/stock/1878/alkem-laboratories-limited' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate = the path in the initiation's business-line build
// (assumptions.businessLines at 30-Sep-2026): India +11% YoY, US +6% YoY in rupees, other international +18% organic plus
// Occlutech at ₹400 cr over 8.5 months (2.5 months in Q2 = ₹118 cr), other operating income ₹90 cr / 4. EBITDA margin =
// Q2FY26's 23.0% less the 40bp FY27E-vs-FY26 change (20.0% vs 20.4%). Below EBITDA: FY27E other income / 4, and the
// rest-of-year run-rate for depreciation and interest after Q1 ((FY27E − Q1) / 3); tax 31% (FY27E); minorities ~₹5 cr.
const q2fy26 = { india: 3027.5 / 1.095, us: 783.0 / 1.024, row: 424.1, rev: 4001.0, gm: 65.0, ebitda: 920.8, pbt: 895.8, pat: 765.1, eps: 63.99 };
q2fy26.oth = q2fy26.rev - q2fy26.india - q2fy26.us - q2fy26.row;
const q1 = { rev: 3740.2, india: 2497.8, us: 743.9, row: 478.5, gm: 67.9, ebitda: 766.1, pbt: 772.0, pat: 520.0, eps: 43.49, dep: 100.2, int: 46.6 };
const act = { rev: 4552.0, india: 3027.5, us: 783.0, row: 671.0, gm: 67.2, ebitda: 1025.2, pbt: 964.6, pat: 675.3, eps: 56.48, dep: 137, rd: 195.3 };
const iDep = 448, iOI = 543, iInt = 190;
const est = { india: q2fy26.india * 1.11, us: q2fy26.us * 1.06, row: q2fy26.row * 1.18 + 400 * 2.5 / 8.5, oth: 90 / 4, gm: 66.75 };
est.rev = est.india + est.us + est.row + est.oth;
est.margin = 920.8 / 4001.0 * 100 - 0.4; est.ebitda = est.rev * est.margin / 100;
est.pbt = est.ebitda + iOI / 4 - (iDep - q1.dep) / 3 - (iInt - q1.int) / 3;
est.pat = est.pbt * 0.69 - 5; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'India sales (₹ cr)', a: act.india, e: est.india, c: null, y: q2fy26.india, q: q1.india, f: 'n0' },
    { k: 'US sales (₹ cr)', a: act.us, e: est.us, c: null, y: q2fy26.us, q: q1.us, f: 'n0' },
    { k: 'Other international incl. Occlutech (₹ cr)', a: act.row, e: est.row, c: null, y: q2fy26.row, q: q1.row, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: est.gm, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.margin, c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to shareholders (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation's business-line build (India +11% YoY, US +6%, other international +18% organic plus ₹${n0(400 * 2.5 / 8.5)} cr of Occlutech for 2.5 months; EBITDA margin = Q2FY26's 23.0% less the 40 bp FY27E change; tax 31%). Gross-margin estimate = mid-point of the 66.5-67% guidance. No pre-results consensus poll was found; Motilal Oswal's note says revenue and EBITDA were ahead of its estimates. India includes biotech and MedTech; Q2FY26 business lines derived from the reported growth rates. PAT fell YoY on tax (effective rate ~30-33% vs ~13% in Q2FY26 as the Sikkim tax holidays ended).`,
  src: [SRC.pr, SRC.scr, SRC.brk],
};

const ops = {
  verticals: [
    ['India (incl. biotech, MedTech)', (act.india / q1.india - 1) * 100, 9.5],
    ['United States (₹)', 5.3, 2.4],
    ['United States (constant currency)', null, -3],
    ['Other international (incl. Occlutech)', 40, 58],
    ['Other international ex-Occlutech', 14, 28.6],
    ['Biotech (Enzene, ₹70 cr)', null, -35],
  ],
  geos: [
    ['Alkem, IQVIA secondary sales', null, 13.8],
    ['Indian pharma market (IPM)', null, 13.8],
    ['Alkem acute', null, 12.1],
    ['IPM acute', null, 12.3],
    ['Alkem chronic', null, 22.4],
    ['IPM chronic', null, 16.0],
  ],
  kpis: [
    ['Business and IQVIA tables: growth in %', 'QoQ | YoY', '', 'Reported rupee growth (the column headers say CC); IQVIA = secondary sales, quarter to Sep-26'],
    ['Gross margin (%)', '67.2', '67.9', 'Q2FY26: 65.0%; +220 bp YoY'],
    ['R&D (₹ cr; % of sales)', '195 (4.3%)', '150 (4.0%)', 'FY27 guide 4-4.5%; RLD purchases in Q2'],
    ['Occlutech sales (₹ cr, est.)', '~126', '–', 'Consolidated from 16-Jul-26; ~80 bp margin dilution (call)'],
    ['D&A (₹ cr)', '137', '100', 'Incl. ₹28 cr Occlutech purchase-price amortisation'],
    ['US price erosion / volume', '~16% / >10%', '–', 'Erosion on one product; no launches (Daman OAI)'],
    ['ANDAs filed / approved', '193 / 170', '192 / 170', 'Approvals incl. 18 tentative'],
    ['Net cash (₹ cr)', '4,905', '5,764', 'After the Occlutech payment'],
    ['India field force (MRs)', '~14,500', '~14,500', '26 launches in H1FY27'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Sandeep Singh, Managing Director', 'Our Q2FY27 performance reflects continued momentum in the India business, supported by focused execution across our acute and chronic portfolios.', 'pr'],
  ['Sandeep Singh, Managing Director', 'The international business delivered steady progress despite continued pricing pressure in the US, with volume growth providing support ... improving execution and operating performance at Enzene remains a key priority.', 'pr'],
  ['Dr Amrut Naik, CEO (joined 11-Nov-2026), as reported', 'Daman remediation is the "topmost priority", to be resolved "in an expeditious manner"; all responses are submitted and the company awaits the FDA re-audit.', 'call'],
  ['Sandeep Singh, MD, as reported', 'The denosumab BLA delay is the "single biggest disappointment"; with 11 players now competing, it "would certainly hurt".', 'call'],
  ['Sandeep Singh, MD, as reported', 'FY27 EBITDA margin guidance stays at 20-21% despite H1 above the range (Occlutech ~80 bp dilution, Enzene ramp uncertain); from FY28 about 50 bp a year of improvement, "hopefully more than that".', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (incl. minorities).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = AS.businessLines;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['India growth (%)', [11, 11, 10.5], BL.growth.india],
    ['US growth, ₹ (%)', [6, 5, 4], BL.growth.us],
    ['Other intl. growth, organic (%)', [18, 15, 14], BL.growth.row],
    ['Occlutech sales (₹ cr)', [400, 650, 750], BL.occlutech],
    ['D&A (₹ cr)', [448, 521, 562], F.dep],
  ],
};
const pct = (a, b) => (a / b - 1) * 100;
const epsChg = ne.map((v, i) => pct(v, oe[i]));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ALKEM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India in line, international strong, US and Daman the drag; small cuts, BUY retained',
  verdict: `In line: revenue +0.7% and EBITDA in line with our path, PAT −1%. We trim FY27-29E EPS by ${Math.min(...epsChg.map(v=>Math.abs(r1(v))))}-${Math.max(...epsChg.map(v=>Math.abs(r1(v))))}% (slower US and India, Occlutech amortisation) and the target by ${Math.abs(Math.round(pct(V.tp, prev.tp)))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+13.8% YoY), 0.7% above our path: India +9.5% (our 11%; IQVIA +13.8% at par with the market, chronic +22.4% vs 16.0%), US +2.4% in rupees (−3% CC on ~16% price erosion), other international +58% (+28.6% ex-Occlutech, our 18%).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 22.5% (our ${r1(est.margin)}%, −50 bp YoY) with gross margin a record-level 67.2% (+220 bp YoY) funding higher R&D (4.3%) and ~80 bp of Occlutech dilution. PAT ₹${n0(act.pat)} cr (−11.7% YoY on the tax-holiday roll-off) in line with our ₹${n0(est.pat)} cr; Occlutech amortisation lifted D&A to ₹137 cr.`,
    'Daman (OAI since Aug-26, ~45% of US sales) is now the swing factor: no US launches in Q2, three important launches and ~8 Daman-filed products due in 6-12 months are delayed; the new CEO calls remediation his "topmost priority". The denosumab BLA delay also pushes out Enzene\'s US CDMO.',
    `What changed: US growth 6% → 4% (FY27E) and 5% → 3% (FY28E), India 11% → 10%, other international 18% → 25%, FY27E margin 20.0% → 20.3% (H1 21.6%; guidance 20-21% held), D&A +₹70-80 cr a year for Occlutech PPA. FY27E EPS ${r1(epsChg[0])}%, FY28E ${r1(epsChg[1])}%; P/E multiple (29.5x Sep-28E) unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis on India and the new international engine, and is weaker where we had flagged risk: the US. India grew at the market (IQVIA +13.8%) with chronic outperforming by 640 bp, but trade generics (mid single digit under a tighter credit policy) keep reported India growth near 10%, below the MD\'s ~11% for FY27. Other international (+28.6% organic, LATAM double digit) and Occlutech (~₹126 cr in 2.5 months, ahead of the ₹400 cr FY27 target run-rate) more than make up for it in FY27E.',
    'The US is the debate. Constant-currency sales fell 3% as one product lost ~16% in price, and with Daman under OAI nothing new launched. Management guides mid single digit CC growth for FY27 with H2 "slightly better", but approvals from Daman are stuck until the FDA re-inspects. We cut US rupee growth to 4% / 3% / 4% for FY27-29E; a warning letter (our bear case) would cost more.',
    `Margins: H1 was 21.6% against 20-21% guidance; we lift FY27E to 20.3% (H2 ~18.8%, Q4 carries the R&D peak and Occlutech/Enzene losses) and keep FY28-29E at 20.8% / 21.3% in line with the MD's ~50 bp a year. Occlutech's purchase-price amortisation (~₹110 cr a year) raises D&A, which is most of the 2-3% cut in FY28-29E EPS. Tax stays at 31% / 30% / 29%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (29.5x on EPS to shareholders)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27E`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (29.5x Sep-28E EPS to shareholders = Alkem's 26.6x median one-year-forward P/E since Apr-2021 x the pharma sector factor; ${pe.mult}x on the engine's EPS, which includes minorities): six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 13-Nov-2026 close of ₹${n0(M.price.last)} (Screener; the stock was 3.6% below the previous week's close). Post-results broker targets range from ₹5,890 (Motilal Oswal, Neutral) to ₹6,600 (ICICI Securities, Buy); ours sits within it. The DCF (₹${n0(dcf.value)}) remains below the price, as at initiation: it does not capture the multiple the market pays for India branded generics.`,
    scen: [['Bear', SC.bear.tp, '22.5x: Daman OAI becomes a warning letter, US approvals stall, CDMO and Occlutech keep losing money'], ['Base', V.tp, '29.5x Sep-28E EPS to shareholders'], ['Bull', SC.bull.tp, '34x: Daman cleared in 6-12 months, India 1.5x the market, CDMO breakeven in FY28']],
  },
  risks: [
    'Daman (OAI; ~45% of US sales): escalation to a warning letter or import alert would delay ~8 pending products and hit existing supply.',
    'US price erosion beyond the one product seen in Q2; tolvaptan and other recent launches lose price faster.',
    'India: trade generics stay weak; NLEM price controls; acute season (Q2 is seasonally strongest).',
    'New businesses: denosumab BLA delay and 11 competitors; Enzene US CDMO and Occlutech take longer than ~18 months to break even.',
    'Tax: effective rate above 31% if start-up losses persist without deferred-tax credit.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results, press release and presentation, the 12-Nov-2026 earnings call (as summarised on results day), post-results broker targets dated 12-13 Nov, and the 13-Nov closing price (Screener.in). Later events are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ALKEM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} / EBITDA ${Math.round(est.ebitda)} (${r1(est.margin)}%) / PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}; EPS chg ${epsChg.map(r1).join(', ')}`);
