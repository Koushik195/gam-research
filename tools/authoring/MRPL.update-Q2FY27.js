// MRPL Q2FY27 results update (dated 15-Oct-2026, the trading day after the 14-Oct-2026 results).
// Writes data/raw/MRPL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MRPL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js MRPL && node tools/authoring/MRPL.update-Q2FY27.js && node src/model.js MRPL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MRPL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MRPL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`MRPL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 15-Oct-2026). The earnings call was held on 4-Nov-2026, after this note:
// management's call commentary is therefore not used; the statements below are from the results filing's notes.
const SRC = {
  eb: { t: 'MRPL Q2FY27 consolidated and standalone results (board meeting 14-Oct-2026), as reported by Equity Bulls (14-Oct-2026, 23:33 IST)', url: 'https://www.equitybulls.com/news/376980/mrpl-reports-q2-h1-fy27-financial-results' },
  pw: { t: 'PSU Watch, 15-Oct-2026 17:41 IST (results filing notes: fire, tax regime, borrowings, cash flow)', url: 'https://psuwatch.com/newsupdates/mrpl-q2-net-profit-nearly-triples-to-rs-1881-crore-even-as-throughput-dips' },
  nk: { t: 'News Karnataka, 15-Oct-2026 (throughput, interim dividend)', url: 'https://newskarnataka.com/mangaluru/mrpl-posts-q2-profit-of-rs-1881-crore-declares-30-interim-dividend/15102026/' },
  pl: { t: 'PL Capital, MRPL Q2FY27 result update (15-Oct-2026): implied GRM, Bloomberg consensus EBITDA, HOLD TP ₹180', url: 'https://www.plindia.com/pl-research/mangalore-refinery-petrochemicals-mrpl-in-q2fy27-result-update-strong-refining-performance-drive-ebitda-beat-hold/' },
  scr: { t: 'Screener.in quarterly results (consolidated; revenue net of excise, EBITDA before other income) and daily prices', url: 'https://www.screener.in/company/MRPL/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E path (old assumptions: throughput 17.8 MMT, EBITDA ₹3,400/t for
// Q2-Q4 per _marginWhy, revenue ₹1,18,835 cr) less Q1 actuals, spread evenly over Q2-Q4; depreciation, finance
// cost and recurring other income at a quarter of FY27E (₹1,624 / 950 / 150 cr); tax 25.2%; 175.26 cr shares.
const q1 = { rev: 38254, ebitda: 1318, pat: 946, eps: 5.40, vol: 4.43, grm: 8.3 };
const est = { vol: (17.8 - q1.vol) / 3, rev: (118834.7 - q1.rev) / 3 };
est.ebitda = est.vol * 3400 / 10; est.pat = (est.ebitda - 1623.86 / 4 - 950 / 4 + 150 / 4) * (1 - 0.252); est.eps = est.pat / 175.26;
const act = { rev: 32516, ebitda: 3279, pat: 1901, eps: 10.85, vol: 4.18, grm: 14.8, exc: 118.76 };
act.adjPat = act.pat + act.exc * (1 - 0.25168);
const ly = { rev: 22649, ebitda: 1488, pat: 627, eps: 3.58, vol: 4.43, grm: 9.1 };
const ept = o => o.ebitda / o.vol * 10, mg = o => o.ebitda / o.rev * 100;
const cons = { ebitda: 3020 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Throughput (MMT)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n2' },
    { k: 'Revenue, net of excise (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Consensus = Bloomberg, via PL Capital' },
    { k: 'EBITDA per tonne (₹)', a: ept(act), e: 3400, c: null, y: ept(ly), q: ept(q1), f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Implied GRM (US$/bbl)', a: act.grm, e: null, c: null, y: ly.grm, q: q1.grm, f: 'n1', note: 'PL Capital estimate; MRPL no longer discloses GRM' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT before exceptional items (₹ cr)', a: act.adjPat, e: est.pat, c: null, y: ly.pat, q: q1.pat - 471.76 * (1 - 0.25168), f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: FY27E throughput 17.8 MMT and revenue ₹1,18,835 cr less Q1 actuals, spread evenly over Q2-Q4 (${est.vol.toFixed(2)} MMT, ₹${n0(est.rev)} cr a quarter), EBITDA ₹3,400/t, a quarter of FY27E depreciation, finance cost and recurring other income, tax 25.2%. Q2 PAT includes a ₹118.76 cr provisional fire loss (exceptional); Q1 included ₹471.76 cr of exceptional price-revision income (Screener books both in other income).`,
  src: [SRC.eb, SRC.scr, SRC.pl],
};

const ops = {
  verticals: [
    [`Throughput (${act.vol} MMT)`, r1((act.vol / q1.vol - 1) * 100), r1((act.vol / ly.vol - 1) * 100)],
    [`Revenue, net of excise (₹${n0(act.rev)} cr)`, r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)],
    [`Net sales per tonne (₹${n0(act.rev / act.vol * 10)})`, r1((act.rev / act.vol / (q1.rev / q1.vol) - 1) * 100), r1((act.rev / act.vol / (ly.rev / ly.vol) - 1) * 100)],
    [`EBITDA (₹${n0(act.ebitda)} cr)`, r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / ly.ebitda - 1) * 100)],
    [`EBITDA per tonne (₹${n0(ept(act))})`, r1((ept(act) / ept(q1) - 1) * 100), r1((ept(act) / ept(ly) - 1) * 100)],
  ],
  geos: [
    ['Exports (₹6,327 cr)', null, -39.2],
    ['Implied GRM (US$14.8/bbl, PL)', r1((14.8 / 8.3 - 1) * 100), r1((14.8 / 9.1 - 1) * 100)],
    ['Finance cost (₹284 cr)', r1((284 / 244 - 1) * 100), r1((284 / 219 - 1) * 100)],
    ['Depreciation (₹407 cr)', r1((407 / 401 - 1) * 100), r1((407 / 371 - 1) * 100)],
  ],
  kpis: [
    ['Throughput, H1 (MMT)', '8.61', '7.95 (H1FY26)', 'Q2 4.18 MMT: maintenance shutdowns (PL); fire at the coker hydrotreater on 30-Sep'],
    ['Total borrowings (₹ cr)', '9,245', '11,563', 'Mar-26: ₹14,334 cr; current borrowings ₹1,194 cr (₹5,829 cr in March)'],
    ['Debt / equity (x)', '0.55', '1.01 (Mar-26)', 'Net worth ₹16,958 cr'],
    ['Operating cash flow, H1 (₹ cr)', '6,009', '–', 'Working capital released despite ₹16,750 cr of inventories'],
    ['Exceptional items (₹ cr)', '(119)', '472', 'Q2: provisional fire loss; Q1: prior-period product price revision'],
    ['Effective tax rate (%)', '25.2', '24.7', 'New regime (s.200, Income Tax Act 2025) from FY27; was 34.9%'],
    ['Interest service coverage (x)', '11.3', '–', 'Q2'],
    ['Interim dividend (₹/share)', '3.0', '–', 'Record date 21-Oct-2026; paid by 4-Nov-2026'],
  ],
  src: [SRC.pw, SRC.nk, SRC.pl, SRC.scr],
};

const filing = 'Q2FY27 results filing (notes), 14-Oct-2026, as reported by PSU Watch, 15-Oct-2026';
const quotes = [
  ['MRPL, results filing', 'A fire broke out at the coker hydrotreater (CHT) unit in Phase III of the refinery complex on September 30.', filing],
  ['MRPL, results filing', 'The affected assets are adequately insured ... the final impact and insurance claims will be recognised once the applicable criteria are met.', filing],
  ['MRPL, results filing', 'The Q1 figure included exceptional income of Rs 471.76 crore ... from a revision of certain petroleum product prices on supplies made in an earlier period.', filing],
  ['MRPL, results filing', 'Assessed the possible effects of ongoing geopolitical conditions and found no significant effect on the carrying amounts of its assets.', filing],
  ['PL Capital (broker view, not management)', 'GRMs [are expected to normalise] as geopolitical disruptions ease and refining cracks revert towards normalized levels.', SRC.pl.t],
].map(([who, text, src]) => ({ who, text, src }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const RB = A.refBuild, oldReal = [66.76, 58.75, 59.34];
const newReal = F.sales.map((s, i) => s / RB.throughput[i] / 100);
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
    ['Throughput (MMT)', [17.8, 18.0, 17.0], RB.throughput],
    ['Realisation (₹ 000 per tonne)', oldReal, newReal.map(r1)],
    ['EBITDA per tonne (₹ 000)', [3.3, 3.4, 3.4], RB.ebitdaPerTonne.map(v => Math.round(v / 10) / 100)],
    ['Finance cost (₹ cr)', [950, 850, 750], A.interest],
  ],
};

const part = V.sotp.parts, ev = part[0], nd = part[1];
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'MRPL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A peak-crack quarter: EBITDA more than double our path. FY27E up 88%; the mid-cycle, and SELL, unchanged',
  verdict: `A large beat on refining margins (implied GRM US$14.8/bbl), 9% above consensus EBITDA. We raise FY27E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)} (lower debt), but FY28-29E stay at mid-cycle margins; at ₹${n0(M.price.last)} our target is ${Math.abs(up)}% below the price: SELL.`,
  takeaways: [
    `EBITDA ₹${n0(act.ebitda)} cr (Screener basis) vs our ₹${n0(est.ebitda)} cr and Bloomberg consensus ₹3,020 cr: ₹${n0(ept(act))} per tonne, 2.6x Q1's ₹${n0(ept(q1))}, on an implied GRM of US$14.8/bbl (Q1 US$8.3). Throughput was weak at 4.18 MMT (−5.6% QoQ, maintenance), so all of the beat is margin.`,
    `PAT ₹${n0(act.pat)} cr (EPS ₹${act.eps}), ₹${n0(act.adjPat)} cr before a ₹118.76 cr provisional loss from a fire in the coker hydrotreater on 30-Sep (insured); our path was ₹${n0(est.pat)} cr. H1 PAT ₹2,846 cr already exceeds our old FY27E of ₹${n0(old.pat[0])} cr.`,
    'The balance sheet moved most: borrowings fell ₹5,089 cr in six months to ₹9,245 cr (debt/equity 0.55 from 1.01) on ₹6,009 cr of H1 operating cash flow; interim dividend ₹3/share.',
    `What changed: FY27E EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr; H2 at ₹5,000/t), throughput trimmed to 17.2 MMT, lower debt and finance cost. FY28-29E EBITDA per tonne stays at the ₹3,400 five-year average, so Sep-28E EBITDA (₹${n0(ev.metric)} cr) is unchanged and the target rises only through lower net debt.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s point that MRPL is a pure refining-margin business: on lower volumes, EBITDA per tonne swung from ₹2,975 to ₹7,844 in one quarter as product cracks spiked with the damage to Middle East and Russian refining. It says little about FY28-29, when we (and PL, at US$7.4/bbl for FY28E) expect GRMs to normalise as disrupted capacity returns. We do not capitalise a peak quarter.',
    `FY27E: H1 EBITDA ₹4,597 cr on 8.61 MMT; we assume H2 at ₹5,000/t (cracks off the Q2 peak but well above mid-cycle) on 8.6 MMT (the fire-hit unit until restored; the extent of lost throughput is not yet disclosed), giving FY27E EBITDA ₹${n0(F.ebitda[0])} cr and PAT ₹${n0(F.pat[0])} cr before exceptional items. FY27E realisation +48% on H1 actuals (₹82,200/t vs our ₹66,800); FY28-29E realisation unchanged in rupees.`,
    `The cash is real: borrowings fell ₹5,089 cr in H1. Higher FY27E free cash flow cuts our Sep-27E net debt to ₹${n0(-nd.metric)} cr (₹${n0(-nd.perShare)}/share; initiation ~₹14,600 cr). We still let working capital grow with crude-linked revenue (~₹3,700 cr in FY27E) although H1 released cash, so this is conservative by ~₹20/share: we keep it because payables on costly crude can unwind as fast as they built. Even so, at ₹${n0(M.price.last)} the market prices MRPL at ~${r1((M.price.last * sh - nd.metric) / ev.metric)}x our mid-cycle Sep-28E EBITDA (EV incl. net debt), i.e. it prices peak margins for longer.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr = EV ₹${n0(ev.value)} cr`, Math.round(ev.perShare)],
      ['Less: net debt', `Sep-27E (½ Mar-27E + ½ Mar-28E), ₹${n0(-nd.metric)} cr`, Math.round(nd.perShare)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the 5x Sep-28E EV/EBITDA multiple (MRPL's own forward median of 5.9x, adjusted for the refiners' de-rating): one quarter of peak cracks is not evidence on the mid-cycle multiple, and the valuation year does not roll two weeks on. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); the 15-Oct-2026 close of ₹${n0(M.price.last)} is ${Math.round(M.price.last / V.tp * 100 - 100)}% above it: SELL retained. The stock closed at ₹185.26 on 14-Oct (+5.3%) and gave it back on 15-Oct (−5.7%). PL Capital (15-Oct) is HOLD with a ₹180 target on 6x FY28E: our target is well below the street because we value mid-cycle EBITDA, not FY27's.`,
    scen: [['Bear', SC.bear.tp, '4x: cracks fall to FY25 levels (GRM ~US$5), EBITDA ~₹2,500/t'], ['Base', V.tp, '5x Sep-28E, mid-cycle ₹3,400/t'], ['Bull', SC.bull.tp, '6x: GRM ~US$10/bbl sustained, SAED withdrawn, ~₹4,300/t']],
  },
  risks: [
    'Upside risk to a SELL: cracks stay at Q2 levels for longer (slow return of damaged Middle East and Russian capacity); each US$1/bbl of GRM is ~₹1,000-1,100 cr of EBITDA.',
    'Fire at the coker hydrotreater: extent and duration of lost throughput and timing of the insurance claim are not yet disclosed.',
    'Policy: special additional excise duty (SAED) on exports and government pricing of retail fuels.',
    'Crude price and rupee swings move inventory gains/losses and working capital (debt fell ₹5,089 cr in H1; it can rise as fast).',
    'Capital allocation: a large petrochemical (Phase IV) project would add debt; not in our numbers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results and notes, results-day news, PL Capital\'s 15-Oct result update (consensus and implied GRM), and the 15-Oct closing price (Screener.in daily series). The Q2 earnings call was held on 4-Nov-2026, after this note, and is not used. Estimates are before exceptional items.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MRPL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}`);
