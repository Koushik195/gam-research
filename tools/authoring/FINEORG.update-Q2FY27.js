// Fine Organic Industries Q2FY27 results update, dated 3-Nov-2026: the board met on Monday 2-Nov-2026 from 12:30 to
// 16:30 IST (after the market closed) and filed the results that evening, so Tuesday 3-Nov is the first trading day after
// them. March year-end (the filing's comparative is the audited "Year ended March 31, 2026"), so Jul-Sep 2026 is Q2FY27.
// Writes data/raw/FINEORG/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/FINEORG.json; old estimates are the initiation's (history.json), old drivers from public/frozen/FINEORG.json.
// Usage: node src/model.js FINEORG && node tools/authoring/FINEORG.update-Q2FY27.js && node src/model.js FINEORG
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FINEORG', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FINEORG.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'FINEORG.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`FINEORG model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The engine's price series has no 3-Nov point (weekly series ends 30-Oct at ₹5,049); the 3-Nov close is Screener's daily point.
const PX = 5089, PXDATE = '2026-11-03', PX2 = 5220;
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the end of 3-Nov-2026). Fine Organic holds one results call a year (May), so there was no Q2 call:
// management's words are the investor presentation's; the May-2026 call is quoted only for context and dated.
const SRC = {
  res: { t: 'Fine Organic Industries, outcome of board meeting and unaudited standalone and consolidated results for the quarter and half year ended 30-Sep-2026 (board meeting 2-Nov-2026, 12:30-16:30 IST; filed with BSE/NSE the same day)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=59e35eaa-e87a-4409-aa02-61801b1b852a.pdf' },
  ppt: { t: 'Fine Organic Industries, Investor Presentation November 2026 (Q2 & H1 FY27), filed with BSE/NSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=68b26084-8aff-4274-9acc-553e814d1dc4.pdf' },
  hsie: { t: 'HDFC Securities, "Chemicals: Q2FY27 Results Preview", 14-Oct-2026 (Fine Organic Q2FY27E; SELL, target ₹4,007)', url: 'https://www.hdfcsec.com/hsl.docs//Chemicals%20-%20Q2FY27%20Results%20Preview%20-%20HSIE-202610141738326866690.pdf' },
  call: { t: 'Fine Organic Industries Q4 & FY26 earnings call, 21-May-2026 (transcript filed 26-May-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fb9cf86f-8d54-4ae2-8008-0d3f5877a9b2.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (2-Nov and 3-Nov-2026 closes)', url: 'https://www.screener.in/company/FINEORG/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the path in the initiation (30-Sep-2026), which said the margin would settle at ~21% after Q1.
// What FY27E left after Q1 (revenue ₹2,626 - 694 cr; EBITDA ₹578 - 174 cr on the model's Screener basis, i.e. after the JV loss)
// split on last year's Q2 share of Q2-Q4 revenue (₹597 of 1,777 cr). Company EBITDA is before the JV loss, so ₹1.9 cr (Q1's
// JV loss) is added back for the comparison. Depreciation, finance cost and other income: FY27E less Q1, split evenly; tax 25%.
const w = 597 / (597 + 555 + 625);
const est = { rev: (init.estimates.sales[0] - 694.17) * w, eb: (init.estimates.ebitda[0] - 174.0) * w, dep: (OF.dep[0] - 13.82) / 3, int: (OF.interest[0] - 0.90) / 3, oi: (OF.otherIncome[0] - 24.25) / 3 };
est.ebitda = est.eb + 1.9; est.pbt = est.eb - est.dep - est.int + est.oi; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
// Consolidated, ₹ cr (filing). EBITDA = the company's: revenue less materials, traded goods, inventory change, employee and other
// expenses (before other income and the share of JV results). PAT and EPS attributable to owners (non-controlling interest -₹0.11 cr).
const act = { rev: 729.39, gp: 315.5, ebitda: 184.93, jv: -2.44, oi: 30.64, dep: 14.43, int: 2.11, pbt: 196.59, tax: 44.47, pat: 152.23, eps: 49.62 };
const q1 = { rev: 694.17, gp: 315.0, ebitda: 176.0, jv: -1.93, oi: 24.25, dep: 13.82, int: 0.90, pbt: 183.55, tax: 45.4, pat: 138.14, eps: 45.06 };
const ly = { rev: 597.29, gp: 248.3, ebitda: 135.15, jv: -1.04, oi: 21.13, dep: 12.81, int: 0.43, pbt: 142.02, tax: 33.5, pat: 108.55, eps: 35.40 };
const cons = { rev: 728.4, ebitda: 164.5, pat: 134.4, eps: 43.8 }; // HSIE preview, 14-Oct-2026 (₹7,284 / 1,645 / 1,344 mn)
const mg = o => o.ebitda / o.rev * 100, gm = o => o.gp / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: null, y: gm(ly), q: gm(q1), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: cons.eps, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated; Oleofine Organics (Malaysia, 80%) and Fine Organic Industries (Thailand, formerly a 45% JV) are consolidated from 9-Sep-2026. EBITDA is the company's (before other income and the JV share, -₹2.4 cr in Q2); our model's Screener basis deducts the JV share (Q2 ₹182.5 cr, 25.0%). GAM est. = the initiation's FY27E less Q1, split on last year's Q2 share of Q2-Q4 revenue (${r1(w * 100)}%): revenue ₹${n0(est.rev)} cr, EBITDA margin ${r1(mg(est))}% (the "~21% for the rest of FY27" we wrote), tax 25%. Consensus = HDFC Securities' Q2FY27 preview (14-Oct-2026); no poll was found. PAT and EPS attributable to owners.`,
  src: [SRC.res, SRC.ppt, SRC.hsie, SRC.scr],
};
// Revenue lines: export and domestic shares are the deck's rounded percentages of consolidated revenue (Q2 ~56%, H1 ~58%, so
// Q1 ~60%); standalone and "subsidiaries less eliminations" (consolidated minus standalone) from the filing. Cost lines: filing.
const g = (a, b) => r1((a / b - 1) * 100);
const ex = { q2: act.rev * 0.56, h1: 1423.56 * 0.58 }; ex.q1 = ex.h1 - ex.q2;
const dm = { q2: act.rev - ex.q2, q1: q1.rev - ex.q1 };
const st = { q2: 693.5, q1: 668.1, ly: 571.9 }, sub = { q2: act.rev - st.q2, q1: q1.rev - st.q1, ly: ly.rev - st.ly };
const ops = {
  verticalsHead: 'Revenue lines, Q2FY27 (consolidated, ₹ cr)', geosHead: 'Profit and cost lines, Q2FY27 (consolidated, ₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [[`Exports (~56%, ~₹${n0(ex.q2)} cr)`, g(ex.q2, ex.q1), null], [`Domestic (~44%, ~₹${n0(dm.q2)} cr)`, g(dm.q2, dm.q1), null],
    [`Standalone (₹${st.q2})`, g(st.q2, st.q1), g(st.q2, st.ly)], [`Subsidiaries less eliminations (₹${r1(sub.q2)})`, g(sub.q2, sub.q1), g(sub.q2, sub.ly)]],
  geos: [[`Gross profit (₹${act.gp})`, g(act.gp, q1.gp), g(act.gp, ly.gp)], ['Employee cost (₹44.4)', g(44.43, 46.88), g(44.43, 37.38)], ['Other expenses (₹86.2)', g(86.16, 92.19), g(86.16, 75.76)],
    ['Standalone EBITDA (₹169.4)', g(169.4, 173.1), g(169.4, 108.3)], [`Other income (₹${act.oi})`, g(act.oi, q1.oi), g(act.oi, ly.oi)], [`Depreciation (₹${act.dep})`, g(act.dep, q1.dep), g(act.dep, ly.dep)]],
  kpis: [
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), `Q2FY26 ${r1(gm(ly))}%; raw-material prices up "marginally" QoQ, ocean freight still rising`],
    ['Export share of revenue (%)', '~56', '~60', 'H1FY27 ~58%; domestic ~44% (Q1 ~40%) carried the QoQ growth'],
    ['Standalone EBITDA margin (%)', '24.4', '25.9', 'Q2FY26 18.9%; standalone revenue +21.3% YoY, +3.8% QoQ'],
    ['Capex, H1 (₹ cr)', '162', '', 'H1FY26 ₹40 cr; consolidated CWIP ₹170.7 cr (₹62.5 cr at Mar-26)'],
    ['Equity put into the SEZ subsidiary (₹ cr, cumulative)', '247.5', '192.5', '₹55 cr in Q2; board raised the limit from ₹300 cr to ₹420 cr on 2-Nov'],
    ['Borrowings, consolidated (₹ cr)', '154.7', '45.0 (Mar-26)', '₹105 cr drawn in H1; finance cost ₹2.1 cr in Q2 (₹0.9 cr in Q1)'],
    ['Cash and bank balances less borrowings (₹ cr)', '1,375', '1,404 (Mar-26)', 'Cash ₹252.6 cr + bank deposits ₹1,277.0 cr; excludes long-dated deposits (₹65.5 cr at Mar-26)'],
    ['Inventory, consolidated (₹ cr)', '518', '402 (Mar-26)', 'Includes the two new subsidiaries; H1 operating cash flow ₹100 cr (₹164 cr) as working capital took ₹199 cr'],
    ['Oleofine (Malaysia) purchase', '₹80.2 cr', '', '80% bought on 9-Sep (50% from Smoothex Chemicals, a promoter-group company); ₹40.8 cr of cash came with it'],
  ],
  src: [SRC.res, SRC.ppt],
};

const quotes = [
  ['Fine Organic, Q2 & H1 FY27 business highlights', 'Demand remained stable during the first half of the year with improved revenue performance', 'ppt'],
  ['Fine Organic, Q2 & H1 FY27 business highlights', 'Raw Material prices increased substantially in the H1 FY27 as compared to H1FY26 with marginal increase in Q2FY27 compared to Q1FY27', 'ppt'],
  ['Fine Organic, on utility costs', 'However, utility costs stabilised marginally in Q2FY27 compared to previous quarter', 'ppt'],
  ['Fine Organic, on freight', 'Ocean freight costs increased substantially in H1 FY27 as compared to H1FY26 and continued to rise QoQ, resulting in higher overall freight and forwarding costs.', 'ppt'],
  ['Fine Organic, on Oleofine', 'The acquisition is in line with the company\'s growth strategy', 'ppt'],
  ['Mukesh Shah, Chairman (May-2026, for context)', 'It\'s going to be very flat till the SEZ plant is commissioned. It is going to be flat. And even if you see some top line growth, it will be because of the price increase not because of any sales growth.', 'call'],
  ['Mukesh Shah, Chairman (May-2026, for context)', 'But as of now, I would say, if you ask me, my sustainable EBITDA is 18% to 20%.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen 30-Sep model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = FZ.research.assumptions, NA = M.research.assumptions;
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
    ['Revenue growth (%)', OA.revenueGrowth, NA.revenueGrowth],
    ['EBITDA margin (%)', OA.ebitdaMargin, NA.ebitdaMargin],
    ['Capex (₹ cr)', OA.capex, NA.capex],
    ['Finance cost (₹ cr)', OA.interest, NA.interest],
    ['Tax rate (%)', OA.taxRate, NA.taxRate],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ppe = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const ch = i => Math.round((ne[i] / oe[i] - 1) * 100), up = r1(upside), pe28 = PX / ne[1];
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'FINEORG', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `The price effect lasts another quarter: margin holds at 25%, PAT +40%. Estimates up 8-20%; target ₹${n0(V.tp)}, ${rating === prev.rating ? `${rating} retained` : `${prev.rating} to ${rating}`}`,
  verdict: `A clear beat (EBITDA ₹${r1(act.ebitda)} cr vs our ₹${n0(est.ebitda)} cr and HSIE's ₹${cons.ebitda} cr), but on price, not volume. We raise FY27E EPS by ${ch(0)}% and FY28-29E by ${ch(1)}% / ${ch(2)}%, and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}. At ₹${n0(PX)} (${r1(pe28)}x FY28E EPS) the stock is ${Math.abs(Math.round(upside))}% above our target: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${g(act.rev, ly.rev)}% YoY, +${g(act.rev, q1.rev)}% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our path and in line with HSIE's ₹${n0(cons.rev)} cr. Standalone +21% YoY; three weeks of Oleofine (Malaysia) and the Thailand plant, consolidated from 9-Sep, added a little. Domestic sales carried the QoQ growth (exports ~56% of revenue, from ~60%).`,
    `EBITDA ₹${r1(act.ebitda)} cr (+${g(act.ebitda, ly.ebitda)}% YoY), margin ${r1(mg(act))}% vs our ${r1(mg(est))}% and HSIE's ${r1(mg(cons))}%. Gross margin slipped to ${r1(gm(act))}% (Q1 ${r1(gm(q1))}%) but staff and other costs fell QoQ. PAT ₹${n0(act.pat)} cr (+40% YoY, EPS ₹${act.eps}) is ${Math.round((act.pat / est.pat - 1) * 100)}% above our path and ${Math.round((act.pat / cons.pat - 1) * 100)}% above HSIE.`,
    'The cash pile is now at work: H1 capex ₹162 cr (₹40 cr a year ago), CWIP ₹171 cr, ₹105 cr of new borrowings, ₹80 cr for Oleofine and a higher (₹420 cr) limit for the SEZ subsidiary. Inventory rose to ₹518 cr and H1 operating cash flow fell to ₹100 cr (₹164 cr).',
    `What changed: FY27E revenue +${NA.revenueGrowth[0]}% (was +${OA.revenueGrowth[0]}%) at a ${NA.ebitdaMargin[0]}% margin (was ${OA.ebitdaMargin[0]}%); FY28-29E margins ${NA.ebitdaMargin[1]}% / ${NA.ebitdaMargin[2]}% (were ${OA.ebitdaMargin[1]}% / ${OA.ebitdaMargin[2]}%). EPS ₹${n0(ne[0])} / ₹${n0(ne[1])} / ₹${n0(ne[2])}. The 22.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation called Q1FY27 a price quarter and assumed the margin would settle near 21% from Q2. That was wrong for Q2: vegetable-oil prices stayed high, raw-material costs rose only "marginally" QoQ, and realisations held, so the margin stayed at 25% for a second quarter. What has not changed is the nature of the growth. Every plant is still full; the chairman said in May that any growth before the SEZ "will be because of the price increase"; and the gross margin is already easing (45.4% in Q1, 43.3% in Q2) while freight rises. Fine holds one results call a year, so there is no new guidance on margins or the SEZ date.',
    `Estimates: H1 revenue is ₹1,424 cr and EBITDA ₹356 cr on our basis (25.0%). For H2 we assume ~₹730 cr of revenue a quarter (standalone flat on Q2, plus ~₹25-30 cr from the new subsidiaries) at ~23%, giving FY27E revenue ₹${n0(F.sales[0])} cr, EBITDA ₹${n0(F.ebitda[0])} cr and EPS ₹${n0(ne[0])} (H1 ₹94.7). FY28E revenue grows only ${NA.revenueGrowth[1]}% and the margin falls to ${NA.ebitdaMargin[1]}% as oil prices and realisations ease before SEZ volumes arrive; EPS ₹${n0(ne[1])}. FY29E +${NA.revenueGrowth[2]}% (first full SEZ year) at ${NA.ebitdaMargin[2]}%; EPS ₹${n0(ne[2])}.`,
    'Projects and balance sheet: SEZ spending is on track (CWIP up ₹108 cr in six months) and part is now debt-funded; the extra ₹120 cr SEZ limit may point to a larger first phase, but no cost or date change was announced, so we keep SEZ capex unchanged and start-up in H2FY28. The US plant still has no cost. Oleofine and the Thailand plant are small; half of Oleofine was bought from a promoter-group company, which is why our governance flag stays AMBER. Net cash is still ~₹1,375 cr.',
    `Why still SELL: our EPS rises, but the stock already pays ${r1(pe28)}x FY28E EPS, close to its own 32x median, for a growth phase that starts only in FY29. Our bull case (FY28-29E margins ${SC.bull.ebitdaMargin[1]}% / ${SC.bull.ebitdaMargin[2]}% and the stock's own 32x median) gives ₹${n0(SC.bull.tp)}; our base case still needs the margin to drift back toward management's own 18-20% range.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 22.5x Sep-28E EPS, derived at initiation from the stock's own one-year-forward P/E median since Apr-2021 (32.1x) and the specialty-chemicals peers' five-year P/E move (-30.1%); five weeks on, only the earnings change. Sep-28E EPS rises to ₹${r1(pe.metric)} (was ₹${r1(ppe.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 3-Nov-2026 close of ₹${n0(PX)}; the stock rose 3.4% on 2-Nov before the results (to ₹${n0(PX2)}) and fell 2.5% on 3-Nov, and is ${Math.abs(r1((PX / prev.price - 1) * 100))}% below the initiation price. EV/EBITDA (₹${n0(ev.value)}) is higher and the DCF (₹${n0(dcf.value)}) lower. HSIE's pre-results call was SELL, ₹4,007.`,
    scen: [['Bear', SC.bear.tp, `20x: oil prices fall and Q1-Q2 realisations reverse; SEZ slips into FY29; margin ${SC.bear.ebitdaMargin[1]}% / ${SC.bear.ebitdaMargin[2]}% in FY28-29E`], ['Base', V.tp, '22.5x Sep-28E EPS'], ['Bull', SC.bull.tp, `32x (own median): realisations hold, margin ${SC.bull.ebitdaMargin[1]}% / ${SC.bull.ebitdaMargin[2]}% in FY28-29E, SEZ starts on time and fills fast`]],
  },
  risks: [
    'Upside risk to our SELL: vegetable-oil prices and realisations stay high through FY28 and the margin holds near 25%; each 1 pt of FY28-29E margin is worth ~₹8 of EPS and ~₹180 of target.',
    'The SEZ starts early or fills faster than we assume, or the US plant is announced with a clear timetable; the market already pays for that phase.',
    'Downside: oil prices fall while ₹518 cr of inventory was bought at high prices; freight and utility costs keep rising.',
    'Capital allocation: debt now funds part of the SEZ; the ₹120 cr higher SEZ limit and the US plant may lift capex above our ₹375 cr for FY28E.',
    'Related-party and integration risk at Oleofine (half bought from a promoter-group company) and the Thailand subsidiary.',
  ],
  estimates,
  keyFinNote: 'Consolidated; Oleofine (Malaysia) and the Thailand company consolidated from 9-Sep-2026. EBITDA on Screener\'s basis (after the share of JV results).',
  asOfNote: 'Written with information public by the end of 3-Nov-2026: the results filed on 2-Nov-2026, the investor presentation filed on 3-Nov-2026, HDFC Securities\' 14-Oct-2026 preview, the May-2026 earnings call (context only; no Q2 call was held) and the 3-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FINEORG Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${r1(est.ebitda)} PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.ebitda} / ${act.pbt} / ${act.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}; ex ${n0(ex.q2)}/${n0(ex.q1)} dm ${n0(dm.q2)}/${n0(dm.q1)}`);
