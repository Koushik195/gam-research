// GRSE Q2FY27 results update (dated 20-Nov-2026, the trading day after the 19-Nov-2026 earnings call; the board
// approved the results on 11-Nov-2026). Writes data/raw/GRSE/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/GRSE.json; old estimates from history.json (initiation).
// Usage: node src/model.js GRSE && node tools/authoring/GRSE.update-Q2FY27.js && node src/model.js GRSE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GRSE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GRSE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-20';
if (M.meta.asOf !== DATE) throw new Error(`GRSE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 20-Nov-2026).
const SRC = {
  pr: { t: 'GRSE Q2/H1FY27 results (board meeting 11-Nov-2026), as reported by PSU Watch (11-Nov-2026, 14:32 IST)', url: 'https://psuwatch.com/defencewatch/grse-q2-profit-rises-12-to-rs-172-crore-h1-pat-jumps-26' },
  call: { t: 'GRSE Q2 & H1FY27 earnings call, 19-Nov-2026 15:30 IST (audio on grse.in the same day; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1afb6bac-1e9a-4142-aa35-0c51553169f5.pdf' },
  q1call: { t: 'GRSE Q1FY27 earnings call, 6-Aug-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=eb03f183-9215-46ce-8b9d-ebc6729f0440.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/GRSE/' },
};

// GAM's implied Q2 estimate = the initiation path: FY27E revenue Rs8,000 cr less Q1's Rs1,815 cr spread evenly over
// Q2-Q4 (the CMD on 6-Aug: Q1 performance "will be able to replicate in the coming quarters"); EBITDA margin 10% (FY27E);
// other income = (FY27E ~Rs300 cr total less Q1's Rs100 cr) / 3; finance cost = (Rs18 cr less Q1's Rs4 cr) / 3;
// depreciation at Q1's Rs14 cr; tax 25.5%.
const est = { rev: (8000 - 1815) / 3 };
est.ebitda = est.rev * 0.10; est.oi = (300 - 100) / 3; est.int = (18 - 4) / 3;
est.pbt = est.ebitda + est.oi - est.int - 14; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 1827, ebitda: 196, oi: 59, pbt: 232, pat: 172, eps: 15.01 };
const q1 = { rev: 1815, ebitda: 149, oi: 100, pbt: 232, pat: 173, eps: 15.09 };
const q2fy26 = { rev: 1677, ebitda: 156, oi: 69, pbt: 209, pat: 154, eps: 13.43 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹8,000 cr less Q1's ₹1,815 cr spread evenly over Q2-Q4 (₹${n0(est.rev)} cr), EBITDA margin 10%, other income ₹${n0(est.oi)} cr (FY27E ~₹300 cr less Q1), tax 25.5%. EBITDA before other income (Screener basis); the company's EBITDA including other income was ₹254 cr. No consensus collected (not found by the update date).`,
  src: [SRC.pr, SRC.scr],
};

const ops = {
  verticals: [['Revenue', 0.7, 8.9], ['EBITDA (before other income)', 31.5, 25.6], ['Other income', -41.0, -14.5], ['PBT', 0.0, 11.0], ['PAT', -0.6, 11.7]],
  geos: [['H1FY27 revenue (₹3,641 cr)', null, 21.9], ['H1FY27 EBITDA (₹345 cr)', null, 28.7], ['H1FY27 PAT (₹345 cr)', null, 25.9], ['Order book, 30-Sep vs 30-Jun (₹12,978 cr)', -4.5, null]],
  kpis: [
    ['Order book (₹ cr)', '12,978', '13,596', '30-Sep; with the NGC signed 2-Nov: ~₹44,846 cr (3.3x FY27E revenue)'],
    ['Next Generation Corvettes (₹ cr)', '32,308', 'L1, unsigned', 'Five ships, signed 2-Nov-2026; first delivery H2CY32, last 2035-36'],
    ['P-17A frigates (balance, ₹ cr)', '3,395', '4,519', 'Third ship through trials, delivery Nov-2026; ~₹1,700 cr base & depot spares left'],
    ['ASW SWC (balance, ₹ cr)', '1,565', '1,815', '5 of 8 delivered (5th on 5-Nov); 7th/8th 75%/63% built, finish H1CY27'],
    ['NGOPV (balance, ₹ cr)', '2,900', '3,075', '3 of 4 launched; revenue peaks FY28, completes FY29'],
    ['Research vessels (balance, ₹ cr)', '1,606', '1,448', 'ORV 55% built (end-2027), ARS 40% (H1CY28), CRVs by FY29'],
    ['MPVs (German client) + dredger (₹ cr)', '1,313', '1,355', 'Dredger delivery Apr-2027'],
    ['New orders since Q1', 'ONGC 4 PSVs (₹984 cr), e-tug, 2 ferries', '', 'Pipeline: ₹25,000 cr of bids closed; P-17B, LPD, MCMV RFPs ~₹1.47 lakh cr'],
    ['Capacity (concurrent builds)', '28 -> 32 by Dec-2026', '28', 'Raichak ~₹2,900 cr (was ~₹2,200 cr), 3.5-4 years'],
  ],
  src: [SRC.call, SRC.pr, SRC.q1call],
};

const quotes = [
  ['Cmde P. R. Hari, CMD', 'There will be a trough, and our peak years, as I have been reiterating in multiple interactive sessions that we had before, are FY26 and \'27.', 'call'],
  ['Cmde P. R. Hari, CMD', 'Revenue recognition, of course, in a moderate way, would commence from financial year \'28.', 'call'],
  ['Cmde P. R. Hari, CMD', 'Here, on a conservative basis, we expect about 7.5% of the order value.', 'call'],
  ['Cmde P. R. Hari, CMD', 'All I can say is that the margins are adequate and akin to the Anti-Submarine Shallow Water Craft project, which is a profitable project.', 'call'],
  ['Cmde P. R. Hari, CMD', 'We expect during the current financial year, the L1 declaration ... the contract conclusion by the end of next financial year, most likely during Q4 FY28.', 'call'],
  ['Cmde P. R. Hari, CMD', 'On a very, very conservative basis, we expect about one-fourth of the chunk.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['NGC revenue (₹ cr)', [0, 1500, 2500], [0, 2000, 3000]],
    ['Existing-book revenue (₹ cr)', [7750, 4300, 2300], [7300, 4800, 2300]],
    ['New-order revenue (₹ cr)', [250, 900, 1800], [200, 900, 1800]],
    ['Capex (₹ cr)', [250, 700, 900], [250, 800, 1000]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = (i) => Math.round((F.pat[i] / old.pat[i] - 1) * 100);
const out = {
  symbol: 'GRSE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-11', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue stalls at ₹1.8k cr; the NGC is signed, but FY26-27 are still the peak. SELL retained',
  verdict: `A miss on revenue (−11% vs our path), a beat on margin. FY27E PAT cut ${Math.abs(ch(0))}%, FY28E raised ${ch(1)}% for the NGC; target up ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the stock trades ~${Math.round(M.price.last / ne[1])}x FY28E EPS: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+9% YoY, +0.7% QoQ), 11% below our ₹${n0(est.rev)} cr path: H1 is ₹3,641 cr, so FY27E ₹8,000 cr needed a 20% step-up in H2. EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%) as the P-17A and ASW SWCs near completion. PAT ₹${n0(act.pat)} cr (+12% YoY), 9% below our path: lower revenue and other income (₹59 cr vs ₹100 cr in Q1).`,
    'The Next Generation Corvette contract (five ships, ₹32,308 cr) was signed on 2-Nov-2026, lifting the order book from ₹12,978 cr to ~₹44,846 cr. The CMD expects ~7.5% of it in the pre-production phase, revenue "in a moderate way" from FY28, and margins "akin to" the profitable ASW SWC.',
    'Management again calls FY26-27 the peak years with "a trough" to follow: the last P-17A delivers this month, ASW SWCs finish in Q1FY28, and the NGC only "picks up substantially" by FY29. P-17B (L1 expected in FY27, contract Q4FY28) and ₹25,000 cr of closed small-ship bids are the upside, not in our numbers.',
    `What changed: FY27E revenue cut to ₹7,500 cr (was ₹8,000 cr); FY28-29E raised by ₹1,000 / 500 cr for the NGC and the ASW/P-17A spill-over. The 20x Sep-28E P/E is unchanged; at ~${Math.round(M.price.last / ((ne[1] + ne[2]) / 2))}x Sep-28E EPS the price discounts P-17B and more.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the shape we argued at initiation: revenue has plateaued at ~₹1,800 cr a quarter as the two programmes that drove FY23-27 (P-17A, signed 2015; ASW SWC, 2019) come to an end. Margins were better than we assumed (10.7%) because completion-stage work is the most profitable, which is also why they will not last into the NGC\'s design-and-procurement phase.',
    'The NGC signing removes the biggest binary risk in our bear case and moves revenue forward: we now model ₹2,000 cr in FY28E and ₹3,000 cr in FY29E (6% and 9% of the order), below the CMD\'s 7.5% "conservative" pre-production guide spread over ~18 months only because design-stage revenue on a nine-year programme has slipped before. With P-17A spares (~₹1,700 cr) and the ASW spill-over, FY28E revenue rises to ₹7,700 cr (was ₹6,700 cr): the trough is shallower and a year later.',
    'Our call is a valuation call, not a business call. Even after a 10% upgrade to FY28E, Sep-28E EPS is ~₹54, so the stock at ₹2,062 trades at ~38x: close to our bull multiple (39x). That needs GRSE to win P-17B as L1 and a large share of the small-ship tenders, and to keep 11% margins on competitively-bid work. We keep SELL.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (20x P/E on Sep-28E EPS, derived at initiation from GRSE's history and the defence-shipyard peers) and roll nothing forward: the quarter changes the earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 20-Nov-2026 close of ₹${n0(M.price.last)}. The stock was ₹2,185 on 13-Nov, after the results, and ₹2,182 at initiation.`,
    scen: [['Bear', SC.bear.tp, '13x: P-17B goes elsewhere, small tenders shared, margin ~7.5%'], ['Base', V.tp, '20x Sep-28E; NGC 6-9% of order value in FY28-29E'], ['Bull', SC.bull.tp, '39x: P-17B L1, a large share of the ₹25,000 cr bids, 11% margin']],
  },
  risks: [
    'Upside: GRSE is declared L1 on P-17B (four frigates, ₹40,000 cr plus) in FY27, or wins more than a quarter of the ₹25,000 cr of closed small-ship bids; the street may price these before contracts are signed.',
    'Upside: the NGC pre-production phase is booked faster than our 6% in FY28E, or a large NGC advance lifts treasury income.',
    'Downside: the pay revision (15-20%, CMD in Aug-2026) and early-stage NGC work dilute margins more than we assume.',
    'Execution: delays on the last ASW SWCs, NGOPV or the export MPVs; liquidated damages.',
    'Capex: Raichak (~₹2,900 cr) and the west-coast yard run over budget or time.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 20-Nov-2026: the 11-Nov-2026 results, results-day news, the 19-Nov-2026 earnings call (audio posted on grse.in that day; quotes as spoken on the call) and the 20-Nov closing price (Screener.in). Rating history and key financials: GRSE has no subsidiaries (standalone).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GRSE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS new ${ne.map(r1)} old ${oe.map(r1)}; pe ${pe.mult} ${r1(pe.metric)}`);
