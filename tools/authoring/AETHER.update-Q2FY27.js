// Aether Industries Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results:
// board approval, results and deck filed on 30-Oct (deck 11:59 IST, during market hours); earnings call the same afternoon).
// Writes data/raw/AETHER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/AETHER.json; the old estimates are the initiation's, from history.json.
// Usage: node src/model.js AETHER && node tools/authoring/AETHER.update-Q2FY27.js && node src/model.js AETHER
// Does NOT run the initiation script (tools/authoring/AETHER.js), which would rewrite the 30-Sep text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AETHER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AETHER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`AETHER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 2-Nov-2026 close).
const SRC = {
  ppt: { t: 'Aether Q2FY27 results presentation (consolidated results, business-model and end-market split), filed with BSE/NSE 30-Oct-2026 (11:59 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=2c4ef6c7-9051-44e0-a2cc-1c6ec52086ff.pdf' },
  call: { t: 'Aether Q2FY27 earnings call, 30-Oct-2026 (afternoon, hosted by HDFC Securities; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0613c9f6-3e1a-460c-9064-9a2bad99a943.pdf' },
  icn: { t: 'Indian Chemical News, results-day report (consolidated PAT ₹68 cr)', url: 'https://www.indianchemicalnews.com/general/lite/aether-industries-posts-q2-consolidated-pat-of-rs-68-cr-32461' },
  scr: { t: 'Screener.in quarterly results and daily closes (consolidated; 29-Oct ₹1,581.0, 30-Oct ₹1,616.2, 2-Nov ₹1,521.8)', url: 'https://www.screener.in/company/AETHER/consolidated/' },
};

// GAM's Q2 estimate = the path the initiation stated: FY27E revenue ₹1,401 cr less Q1 actual ₹326.6 cr leaves ₹1,074 cr
// for Q2-Q4, +18.9% on the ₹904 cr of Q2-Q4FY26 (280.1 / 318.8 / 305.1); applied to Q2FY26 gives ₹333 cr. EBITDA margin
// for Q2-Q4 = (₹427 cr FY27E - Q1 ₹102.8 cr) / ₹1,074 cr = 30.2%. PAT = EBITDA + other income ~₹0.9 cr (FY27E ₹10.5 cr
// less Q1 ₹7.7 cr, over three quarters) - depreciation ~₹23.5 cr - interest ~₹9.0 cr (FY27E ₹32.5 cr less Q1 ₹5.6 cr), tax 25%.
const est = {};
est.rev = 280.1 * ((1401 - 326.6) / (280.1 + 318.8 + 305.1));
est.ebitda = est.rev * ((427 - 102.8) / (1401 - 326.6));
est.pat = (est.ebitda + 0.9 - 23.5 - 9.0) * 0.75;
est.eps = est.pat / sh;
const act = { rev: 347.2, ebitda: 110.4, pat: 68.0, eps: 5.12, cem: 197.0, lsm: 115.3, crams: 31.1 };
const q1 = { rev: 326.6, ebitda: 102.8, pat: 62.7, eps: 4.73, cem: 165.6, lsm: 125.8, crams: 30.1 };
const ly = { rev: 280.1, ebitda: 85.3, pat: 54.0, eps: 4.07, cem: 131.3, lsm: 113.9, crams: 25.1 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'CEM revenue (₹ cr)', a: act.cem, e: null, c: null, y: ly.cem, q: q1.cem, f: 'n0' },
    { k: 'LSM revenue (₹ cr)', a: act.lsm, e: null, c: null, y: ly.lsm, q: q1.lsm, f: 'n0' },
    { k: 'CRAMS revenue (₹ cr)', a: act.crams, e: null, c: null, y: ly.crams, q: q1.crams, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue less Q1 actual spread over Q2-Q4 at +18.9% YoY (Q2 ₹${n0(est.rev)} cr), EBITDA margin 30.2% for Q2-Q4, other income ~₹0.9 cr, depreciation ~₹23.5 cr, interest ~₹9 cr, tax 25%. EBITDA before other income (company and Screener basis). We found no published consensus for the quarter by 2-Nov. Business-model revenue from the deck (₹ m / 10); the residual (~₹4 cr) is export incentives and other.`,
  src: [SRC.ppt, SRC.icn, SRC.scr],
};

// Ops tables: the page labels the columns "QoQ CC / YoY CC" and the tables "Industry vertical / Geography";
// for Aether these are reported-rupee growth by business model and by end-market (Q1 = H1 less Q2, from deck shares).
const ops = {
  verticals: [
    ['CEM (contract/exclusive mfg), ₹', r1((act.cem / q1.cem - 1) * 100), r1((act.cem / ly.cem - 1) * 100)],
    ['LSM (own products), ₹', r1((act.lsm / q1.lsm - 1) * 100), r1((act.lsm / ly.lsm - 1) * 100)],
    ['CRAMS (research services), ₹', r1((act.crams / q1.crams - 1) * 100), r1((act.crams / ly.crams - 1) * 100)],
    ['Total revenue, ₹', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)],
  ],
  geos: [
    ['End-market: Oil & gas (33% of sales)', 13.4, 120.2],
    ['End-market: Material science (18%)', 6.3, 14.4],
    ['End-market: Pharmaceuticals (27%)', -12.0, -9.9],
    ['End-market: Agrochemicals (8%)', -10.3, -26.4],
  ],
  kpis: [
    ['CEM + CRAMS share of revenue (%)', '66', '60', 'Goal 70% within two years; CEM alone 57%'],
    ['EBITDA margin (%)', '31.8', '31.5', 'H1 31.6%; guidance "30%" called conservative by the CFO'],
    ['Oil & gas share of revenue (%)', '33.4', '31.4', 'Q2FY26: 18.8%; second Baker Hughes product set shipped in Q2'],
    ['Baker Hughes opportunity (₹ cr)', '750-800', '300-400', 'Target >US$100 m of business "in the very near future"'],
    ['Magnum (Site 5) blocks with line of sight', '14 of 16', 'n.a.', '2 pharma LSM blocks running; semiconductor + agro CEM blocks from Q4FY27'],
    ['New customers', '6 (H1: 16)', '10', '>20 customer and certification audits in H1'],
    ['Working capital (days)', '~165', '~162 (Mar-26)', 'Inventory built for Milliken and Magnum start-ups'],
    ['FY27 capex guidance (₹ cr)', '350-370', '300-350', '~₹400 cr of CWIP to be capitalised by Mar-27'],
    ['R&D spend, H1 (% of revenue)', '6.0', '7.3 (FY26)', '>65 CRAMS projects; R&D moved to 24/7'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Rohan Desai, Promoter & WTD', 'We have commercialized an entire new set of oilfield industrial chemicals for Baker Hughes, which have been shipped in quarter 2 of financial year 2027.', 'call'],
  ['Rohan Desai, Promoter & WTD', 'The other -- these new products which we have started manufacturing for them is a potential market for another INR400 crores. So the total Baker opportunity does become good around INR750 crores to INR800 crores as we speak today.', 'call'],
  ['Dr Aman Desai, Promoter & WTD', 'We plan to start at 200 to 250 tons per year in Q4 FY 2027 with a projected path of around 600 tons per year over time. (agrochemical NCE, CEM contract at Magnum)', 'call'],
  ['Dr Aman Desai, Promoter & WTD', 'We now do have line of sight on 14 of the 16 production blocks at Magnum ... It\'s a realistic best scenario, but still is the best case scenario.', 'call'],
  ['Rohan Desai, Promoter & WTD', 'At maturity, we are looking at INR300 crores to INR400 crores of top line from semiconductor ... 2029, let\'s say that.', 'call'],
  ['Faiz Nagariya, CFO', 'The margins will be more than the 30%, which we are always guiding, but we are being conservative.', 'call'],
  ['Faiz Nagariya, CFO', 'INR350 crores to INR370 crores, we think it will be not more than that. (FY27 capex)', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const AS = M.forecast.assumptions || {};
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
    ['CEM revenue growth (%)', [38, 30, 26], [48, 32, 26]],
    ['LSM revenue growth (%)', [10, 22, 20], [2, 22, 20]],
    ['Interest (₹ cr)', [32.5, 50.1, 66.9], [25, 50.1, 66.9]],
    ['Capex (₹ cr)', [330, 350, 350], [360, 350, 350]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, px = M.price.last;
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const tpChg = r1((V.tp / prev.tp - 1) * 100);
const fwd = px / (0.5 * ne[1] + 0.5 * ne[2]);
const out = {
  symbol: 'AETHER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: px, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'CEM carries a clean beat and Magnum fills on paper; EPS up ~5-7%, but the price still discounts years of it. SELL retained',
  verdict: `A beat: revenue ${r1((act.rev / est.rev - 1) * 100)}%, EBITDA ${r1((act.ebitda / est.ebitda - 1) * 100)}% and PAT ${r1((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E EPS by ${Math.min(...epsChg)}-${Math.max(...epsChg)}% and the target by ${tpChg}% to ₹${n0(V.tp)}; at ₹${n0(px)} the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+24% YoY, +6% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path (₹${n0(est.rev)} cr). CEM ₹${n0(act.cem)} cr (+50% YoY, +19% QoQ) did all the work; LSM ₹${n0(act.lsm)} cr was flat YoY and down 8% QoQ even with the first Magnum pharma blocks running; CRAMS +24% YoY.`,
    `EBITDA margin 31.8% (our path 30.2%; Q1 31.5%) as CEM reached 57% of sales; PAT ₹${n0(act.pat)} cr (+26% YoY) is ${r1((act.pat / est.pat - 1) * 100)}% above our path, helped by low expensed interest (₹5.3 cr; Magnum interest is still capitalised).`,
    'Pipeline news: a second Baker Hughes product set (opportunity now ₹750-800 cr), first semiconductor shipments (₹300-400 cr at maturity by ~FY29), an agrochemical NCE contract from Q4FY27, and line of sight on 14 of 16 Magnum blocks, management\'s "realistic best case". No contract values or revenue guidance.',
    `What changed: CEM growth up to 48% for FY27E (was 38%), LSM cut to 2% (was 10%), EBITDA margin +50 bp a year (31.0/31.5/32.0%). FY27E/FY28E EPS ₹${r1(ne[0])}/₹${r1(ne[1])}. The 38.5x Sep-28E P/E is unchanged; the stock trades at ~${Math.round(fwd)}x Sep-28E.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the part of the initiation thesis that was never in doubt: CEM is ramping fast (+50% YoY) and the mix shift lifts margins. Oil & gas is now a third of revenue (19% a year ago), with Baker Hughes widening the relationship into a second product set from the existing Strata plant at no extra capex.',
    'It also confirms our worry about LSM: own-product revenue was flat YoY and fell 8% QoQ, pharma and agro revenue fell 10-26% YoY, and the first Magnum pharma blocks are ramping "step by step". Working capital rose to ~165 days on inventory for new contracts. We cut FY27E LSM growth to 2%.',
    `Our numbers: FY27E revenue ₹${n0(F.sales[0])} cr (+${r1((F.sales[0] / 1160.1 - 1) * 100)}%; H2 needs ~₹${n0((F.sales[0] - 673.8) / 2)} cr a quarter, ~7% above Q2), FY28-29E +27%/+23% with Magnum CEM blocks (semiconductor, agro NCE, material science) filling. EPS rises ${Math.min(...epsChg)}-${Math.max(...epsChg)}%. The 14-of-16 block pipeline is the bull case, not our base: none of the large contracts is signed or priced, and management called it the best case.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (38.5x Sep-28E P/E: Aether's median one-year-forward P/E since Oct-2022 times the specialty-chemicals peers' de-rating, set at initiation); the quarter raises earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, +${tpChg}%), ${Math.abs(Math.round(up))}% below the 2-Nov-2026 close of ₹${n0(px)}. The stock rose 14% in the week before results (₹1,413 on 23-Oct to ₹1,581 on 29-Oct), +2.2% on results day to ₹1,616 and fell 5.8% on 2-Nov; it is ${Math.abs(r1((px / prev.price - 1) * 100))}% below the ₹${n0(prev.price)} at initiation. The last broker target we found before the results is HSIE's ₹1,429 (1-Jul-2026); we found none published after the results by 2-Nov.`,
    scen: [['Bear', SC.bear.tp, '34.5x: LSM prices normalise, Magnum blocks run below capacity, a large CEM customer cuts orders'], ['Base', V.tp, '38.5x Sep-28E'], ['Bull', SC.bull.tp, '52x: Magnum fills as management hopes, margins 33-34%, semiconductor and agro NCE ramp on time']],
  },
  risks: [
    'Upside risk to our SELL: the large Magnum contracts (material-science multinational, oil & gas major, agro NCE) are signed and priced soon, filling most of the 16 blocks within two to three years; the market keeps paying 60x+ forward earnings.',
    'Customer concentration: Baker Hughes and a few CEM partners drive growth; one customer is ~19% of revenue.',
    'LSM: prices lifted by the Middle East conflict may normalise; pharma and agro demand is weak.',
    'Working capital (~165 days) and capex (₹350-370 cr in FY27) keep free cash flow negative; interest expense rises as Magnum is capitalised.',
    'Execution and safety at a 31-acre greenfield site (the 2023 fire cost most of FY24).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and investor presentation, the 30-Oct-2026 earnings call (transcript filed with the exchanges later), results-day news, and the 2-Nov-2026 closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AETHER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
