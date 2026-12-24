// FACT Q2FY27 results update (dated 16-Nov-2026, the trading day after the 13-Nov-2026 results, a Friday).
// Writes data/raw/FACT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/FACT.json; old estimates are the initiation's (history.json). Usage: node src/model.js FACT && node tools/authoring/FACT.update-Q2FY27.js
// FACT holds no earnings calls and publishes no presentation; the filing (standalone results, segment note) is on NSE/BSE,
// whose archives refuse automated fetches. Figures are taken from results-day reports that reproduce the filing, cross-checked
// against Screener's quarterly table (revenue 1,464; operating profit 98; PAT 39; EPS 0.61).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FACT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FACT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`FACT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  cai: { t: 'CompoundingAI (Cofacto), "FACT Q2 FY27 results analysis", 13-Nov-2026 (reproduces the filed results, segment note and H1 balance sheet)', url: 'https://compoundingai.in/market-news/fact-q2-fy27-results-analysis' },
  up: { t: 'Upstox News, 13-Nov-2026 15:50 IST (results announced in market hours; raw-material cost, volumes)', url: 'https://upstox.com/news/market-news/earnings/fertilizers-and-chemicals-q2-profits-surge-88-despite-a-fall-in-top-line-growth-stock-jumps-over-5/article-203431/' },
  ao: { t: 'Angel One News, 13-Nov-2026 16:00 IST (total income, PAT, EPS, H1 loss, NSE close ₹808.20)', url: 'https://www.angelone.in/news/stocks/fertilisers-and-chemicals-travancore-share-price-in-focus-after-q2-fy27-earnings-results-net-profit-up-88-3-yoy' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closes (13-Nov ₹808.20; 16-Nov ₹793.95)', url: 'https://www.screener.in/company/FACT/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation expected
// Q2 plant shutdowns and a later recovery, so an even spread is if anything generous to Q2): revenue (5,896 - 1,253)/3,
// EBITDA (59 + 30)/3, other income (130 - 34)/3, finance cost (255 - 62)/3, depreciation (38 - 7)/3; nil tax.
const est = { rev: (5896 - 1253) / 3, ebitda: (59 + 30) / 3 };
est.pat = est.ebitda + (130 - 34) / 3 - (255 - 62) / 3 - (38 - 7) / 3; est.eps = est.pat / 64.71;
const act = { rev: 1463.73, ebitda: 98, pat: 39.28, eps: 0.61, pbt: 66 };
const q1 = { rev: 1253, ebitda: -30, pat: -61.94, eps: -0.96 };
const y = { rev: 1629.3, ebitda: 39, pat: 20.86, eps: 0.32 };
const ex = { ebitda: act.ebitda - 63.95 - 25.25 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr; Q1FY27: (30))', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: null, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA before one-offs (₹ cr)', a: ex.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: null, f: 'n0', note: 'Less the ₹63.95 cr sulphur/acid package and ₹25.25 cr write-back' },
    { k: 'PAT (₹ cr; GAM est. (13), Q1 (62): beat)', a: act.pat, e: null, c: null, y: y.pat, q: null, f: 'n0' },
    { k: 'EPS (₹; GAM est. (0.20), Q1 (0.96))', a: act.eps, e: null, c: null, y: y.eps, q: null, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27, spread evenly over Q2-Q4: revenue ₹${n0(est.rev)} cr, EBITDA ₹${n0(est.ebitda)} cr, other income ₹32 cr, finance cost ₹64 cr, depreciation ₹10 cr, nil tax. EBITDA on Screener's basis (revenue less operating expenses). The beat is policy, not operations: before the Department of Fertilizers' sulphur/acid package (₹63.95 cr, effective Jun-2026) and a ₹25.25 cr provision write-back, EBITDA was ~₹${n0(ex.ebitda)} cr. PAT also carries ~₹26 cr of tax (40%). Where our estimate or Q1 is a loss, the variance is not meaningful: those figures are in the row label (PAT and EPS beat our loss path). No consensus exists: no broker covers FACT.`,
  src: [SRC.cai, SRC.ao, SRC.up, SRC.scr],
};

const ops = {
  verticals: [['Revenue (all fertiliser; Petrochemical idle)', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / y.rev - 1) * 100)], ['Fertiliser segment result', null, 121], ['EBITDA', null, r1((act.ebitda / y.ebitda - 1) * 100)], ['PAT', null, 88.3], ['H1FY27 revenue', null, r1(((1253 + act.rev) / (1043 + 1629.3) - 1) * 100)]],
  geos: [['Raw material cost', null, 18], ['Employee cost', null, -15.5], ['Other expenses', null, -11.7], ['Finance cost', null, -4.9], ['Fertiliser sales volume (approx.)', null, -10]],
  kpis: [
    ['Fertiliser segment result (₹ cr / margin)', '100.9 / 6.9%', '', 'Q2FY26 margin 2.8%; the package and write-back are inside it'],
    ['DoF sulphur/acid package (₹ cr)', '63.95', '', 'Notified effective Jun-2026; relief for the West Asia sulphur spike'],
    ['Provision write-back (₹ cr)', '25.25', '', 'One-off'],
    ['Material cost (% of revenue)', '67.0', '68.7', 'FY26 ~60%; total consumption ratio 74.7% (Q1 80.0%)'],
    ['H1 operating cash flow (₹ cr)', '(904)', '', 'H1FY26 ₹(142) cr; inventories ₹3,221 cr (+160%), payables ₹1,764 cr'],
    ['Cash and equivalents, Sep-26 (₹ cr)', '68.8', '', 'Cash and deposits were ₹1,670 cr at Mar-26'],
    ['Penal interest not booked, H1 (₹ cr)', '24.3', '', 'Government loan restructuring still pending'],
    ['Petrochemical segment loss, H1 (₹ cr)', '(10.6)', '', 'H1FY26 ₹(30.2) cr; caprolactam plant idle'],
    ['H1FY27 PAT (₹ cr)', '(22.7)', '', 'H1FY26 profit ₹25.1 cr'],
  ],
  src: [SRC.cai, SRC.up, SRC.ao],
};

// FACT holds no earnings call and issued no press release beyond the filing: the lines below are the filing as reported, not management speech.
const quotes = [
  ['Results-day analysis of the filing (CompoundingAI)', 'The improvement is policy-assisted: the ₹63.95 cr DoF subsidy package and the ₹25.25 cr provision write-back together exceed Q2 PBT.', 'cai'],
  ['Results-day analysis of the filing (CompoundingAI)', 'A sulphur/acid-specific package was notified effective Jun-2026; the DoF loan restructuring remains pending; the NP plant is not addressed in the filing.', 'cai'],
  ['Upstox News, results day', 'Raw material cost rose nearly 18% YoY to ₹980 crore while fertiliser sales fell about 10%; profit was helped by unsold inventory.', 'up'],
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
    ['Revenue growth (%)', [3, 15, 8], F.salesGrowth.map(r1)],
    ['Other income (₹ cr)', [130, 120, 120], F.otherIncome],
    ['Finance cost (₹ cr)', [255, 260, 265], F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, upside = r1(V.upside);
const out = {
  symbol: 'FACT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A subsidy-made profit; the cash went into inventory. FY27E loss narrowed, FY28-29E EPS cut; SELL, target ₹10',
  verdict: `A headline beat (PAT ₹39 cr against our ~₹${n0(est.pat)} cr loss path), but ₹89 cr of one-offs explain all of it: before the sulphur package and a write-back, EBITDA was ~₹${n0(ex.ebitda)} cr. We narrow the FY27E loss, cut FY28-29E EPS by ${Math.abs(Math.round((ne[1] / oe[1] - 1) * 100))}% / ${Math.abs(Math.round((ne[2] / oe[2] - 1) * 100))}% on lost deposit income, and lower the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(px)}: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (-10% YoY, +17% QoQ), ${Math.abs(Math.round((act.rev / est.rev - 1) * 100))}% below our path; fertiliser volumes fell ~10% while raw-material cost rose ~18% YoY to ₹980 cr. H1 revenue ₹2,717 cr is +1.7% YoY.`,
    `EBITDA ₹${n0(act.ebitda)} cr (6.7%) against ₹${n0(est.ebitda)} cr on our path and ₹-30 cr in Q1. It includes the Department of Fertilizers' ₹63.95 cr sulphur/acid package (effective Jun-2026) and a ₹25.25 cr write-back: the business itself earned ~₹${n0(ex.ebitda)} cr. PAT ₹39 cr; H1 is still a ₹23 cr loss.`,
    'The balance sheet is the bigger news: H1 operating cash flow ₹(904) cr as inventories rose 160% to ₹3,221 cr; cash and equivalents ₹69 cr at Sep-26. ₹24 cr of H1 penal interest on the Government loan is not booked; the restructuring is still pending.',
    'What changed: FY27E EBITDA margin 2.5% (was 1.0%) as the package continues while sulphur stays high; other income cut to ₹110 / 80 / 80 cr (was 130 / 120 / 120) because the deposits that earned it have gone into stock. FY28-29E margins and the 12x P/E are unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that FACT earns close to nothing on record volumes and that the Government loan eats the rest. Q2 does not change that: the profit came from a Government package and a write-back, not from price or cost. It does show that the Government will cushion a cost spike, which is why we narrow the FY27E loss to ₹36 cr (was ₹104 cr), but the package is relief, not a change in the NBS pricing that caps FACT\'s margin, so FY28-29E margins stay at 4.0% / 4.5%.',
    'The new risk is cash. ₹904 cr went into working capital in six months (inventory ₹3,221 cr against payables of ₹1,764 cr), leaving ₹69 cr of cash and equivalents. Interest on deposits was most of FACT\'s other income (₹164 cr in FY26); we cut it by ₹20 cr in FY27E and ₹40 cr a year from FY28E. If the stock unwinds in H2 (the rabi season), part of this comes back; if not, FACT may need working-capital debt on top of the 13.5% Government loan.',
    `Net effect: the FY27E loss narrows to ₹${n0(-F.pat[0])} cr (was ₹104 cr; the table shows this as a negative % change on a negative base). FY28E EPS ₹${ne[1].toFixed(2)} (was ₹${oe[1].toFixed(2)}), FY29E ₹${ne[2].toFixed(2)} (was ₹${oe[2].toFixed(2)}). Nothing in the quarter moves the price toward value: at ₹${n0(px)} the market value is ~₹${n0(px * 64.71)} cr for a company that will earn well under ₹100 cr in FY29E even with the package.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt incl. the Government loan`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (12x Sep-28E P/E: FACT's own forward-P/E median since Apr-2021 times the fertiliser set's de-rating, set at initiation); the quarter changes the earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 16-Nov-2026 close of ₹${n0(px)}. The stock closed at ₹808.20 on results day (+0.8%) and ₹793.95 on 16-Nov, ${r1((px / prev.price - 1) * 100)}% above our initiation price. No broker covers FACT; there is no street target.`,
    scen: [['Bear', SC.bear.tp, '10x: package lapses, inventory unwinds at a loss, working-capital debt'], ['Base', V.tp, '12x Sep-28E'], ['Bull', SC.bull.tp, '14x: inputs normalise, NP plant fills, margin ~6.5-7%']],
  },
  risks: [
    'Upside: the Government restructures the loan (interest waiver or conversion to equity): the initiation put restructured Sep-28E EPS at ~₹3.99, worth ~₹48 at 12x.',
    'Upside: the sulphur/acid package is extended or enlarged, or NBS rates rise faster than input costs.',
    'Upside: a land sale, CAPEX 2.0 approval or an offer for sale that re-prices the 1% free float.',
    'Downside (to earnings): inventory built at high input prices is sold at lower NBS-linked prices; the ~₹438 cr penal-interest claim is booked.',
    'The price is set by ~1% of the shares; it can stay far from value for a long time.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results as reported on results day (FACT holds no call), and the 16-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FACT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
