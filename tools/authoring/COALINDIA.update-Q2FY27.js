// COALINDIA Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results, released after market).
// Writes data/raw/COALINDIA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/COALINDIA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js COALINDIA && node tools/authoring/COALINDIA.update-Q2FY27.js && node src/model.js COALINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COALINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COALINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`COALINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, BL = M.forecast.assumptions.build;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 30-Oct-2026 close). No earnings-call transcript was found for the quarter: commentary is
// from the results filing and post-results broker notes.
const SRC = {
  filing: { t: 'Coal India Q2FY27 unaudited results and board outcome (2nd interim dividend), 29-Oct-2026, as reported by Upstox (29-Oct-2026, 18:44 IST)', url: 'https://upstox.com/news/market-news/earnings/coal-india-q2-results-net-profit-rises-53-to-6-516-crore-yo-y-board-declares-second-dividend-for-fy-27/article-202658/' },
  ani: { t: 'ANI via NewKerala, 29-Oct-2026 (production 151.37 MT, offtake 186.34 MT, PAT incl. minorities)', url: 'https://www.newkerala.com/news/a/coal-indias-q2-net-profit-rises-57-rs-343.htm' },
  poll: { t: 'Multibagg Market Pulse, 29-Oct-2026 (CNBC-TV18 poll: revenue ₹41,602 cr, EBITDA ₹9,220 cr, PAT ₹6,418 cr)', url: 'https://www.multibagg.ai/market-pulse/articles/coal-india-q2-profit-dividend-cmvu7h0pp005k2gqixaeuilmc' },
  axis: { t: 'Axis Securities, Coal India Q2FY27 result update, 30-Oct-2026 (BUY, TP ₹470; cost lines, realisations, Bloomberg consensus)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/d78897b1_Coal-India-Ltd---Q2FY27-Result-Update---30102026.pdf' },
  pl: { t: 'PL Capital, Coal India Q2FY27 result update, 30-Oct-2026 (ACCUMULATE, TP ₹465)', url: 'https://www.plindia.com/pl-research/coal-india-coal-in-q2fy27-result-update-strong-volume-growth-drives-earnings-accumulate/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA includes the stripping activity credit, as in every quarter) and daily closes', url: 'https://www.screener.in/company/COALINDIA/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's path: offtake Jul 64.2 MT + Aug 60.6 MT (both known at 30-Sep) + Sep at +3%
// on Sep-25's 54.4 MT; revenue per tonne at the FY27E average (₹1,80,845 cr / 777.1 MT); EBITDA per tonne = Q2FY26's ₹397
// (6,593 / 166.1 MT, the monsoon quarter) scaled by FY27E/FY26 EBITDA per tonne (565/555); other income and D&A at a
// quarter of FY27E (₹10,839 cr / ₹10,292 cr), finance cost ₹333 cr, tax 25%.
const est = { qty: 64.2 + 60.6 + 54.4 * 1.03 };
est.rev = est.qty * (180845 / 777.1); est.ebitda = est.qty * (6593 / 166.1) * (565 / 555); // ₹ cr per MT
est.pat = (est.ebitda + 10839 / 4 - 10292 / 4 - 1330 / 4) * 0.75; est.eps = est.pat / sh;
const act = { qty: 186.34, rev: 44179, ebitda: 8499, pbt: 8728, pat: 6516, eps: 10.57 };
const q1 = { qty: 197.86, rev: 46255, ebitda: 12069, pbt: 11719, pat: 8850, eps: 14.36 };
const yq = { qty: 166.10, rev: 36553, ebitda: 6593, pbt: 5992, pat: 4259, eps: 6.91 };
const mg = o => o.ebitda / o.rev * 100, pt = o => o.ebitda / o.qty * 10;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Coal offtake (MT)', a: act.qty, e: est.qty, c: null, y: yq.qty, q: q1.qty, f: 'n1' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 41602, y: yq.rev, q: q1.rev, f: 'n0', note: 'Consensus = CNBC-TV18 poll' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 9220, y: yq.ebitda, q: q1.ebitda, f: 'n0', note: 'Incl. stripping credit (₹1,105 cr in Q2)' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 9220 / 41602 * 100, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA per tonne (₹)', a: pt(act), e: pt(est), c: null, y: pt(yq), q: pt(q1), f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pat / 0.75, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: 6418, y: yq.pat, q: q1.pat, f: 'n0', note: 'Consensus = CNBC-TV18 poll; Bloomberg ₹6,890 cr (Axis)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: offtake ${r1(est.qty)} MT (Jul and Aug actual, Sep +3%), FY27E revenue per tonne (₹2,327), EBITDA per tonne of ₹404 (Q2FY26's ₹397 scaled by our FY27E/FY26 ratio), a quarter of FY27E other income, D&A and finance cost, tax 25%. EBITDA is reported (incl. the stripping activity credit: ₹1,105 cr in Q2FY27, ₹871 cr in Q2FY26); ex-credit EBITDA was ₹7,394 cr, ₹397/t (Axis). Q1FY27 offtake = H1 384.20 MT less Q2.`,
  src: [SRC.filing, SRC.ani, SRC.poll, SRC.axis, SRC.scr],
};

const ops = {
  // Rows are [label, QoQ %, YoY %] (the page's column order; its headers read "vertical / geography / CC": engine gap).
  verticals: [['Coal offtake (186.3 MT)', -5.8, 12.2], ['Production (151.37 MT)', null, 3.8], ['FSA volume', null, 11.9], ['E-auction volume (~23 MT)', null, 50.6], ['Overburden removal (352.9 M.CuM)', null, 1]],
  geos: [['FSA realisation ex levies (₹1,510/t)', null, 3.8], ['E-auction realisation (₹2,283/t)', -1.5, 0], ['Washed and other coal (₹3,614/t)', null, 94.7], ['Blended realisation ex levies (₹1,647/t)', 3, 6]],
  kpis: [
    ['E-auction premium over FSA (%)', '51', '57 (Q2FY26)', 'Axis; our FY27E had ~65%'],
    ['E-auction share of offtake (%)', '12', '9 (Q2FY26)', 'PL; Q1FY27 13.4%'],
    ['Employee cost (₹ cr)', '11,777', '11,023 (Q1)', '+8% YoY, +7% QoQ: NCWA-XII from 1-Jul-2026'],
    ['Contractual expense (₹ cr)', '7,326', '8,658 (Q1)', '+18% YoY (70% of H1 output via contractors)'],
    ['Materials, purchases, stock change (₹ cr)', '5,804', '4,677 (Q1)', '+60% YoY: diesel, explosives, inventory drawdown'],
    ['Pithead stock (MT, 30-Sep)', '66.6', '101.4 (30-Jun)', '−49% since March; −38% YoY'],
    ['Other income (₹ cr)', '2,654', '2,141 (Q2FY26)', '+24% YoY (Screener incl. JV share: ₹2,948 cr)'],
    ['H1 capex (₹ cr)', '7,966', '6,283 (H1FY26)', '+27%; 109% of the H1 plan'],
    ['2nd interim dividend (₹/share)', '10.25', '5.50 (1st)', 'H1 ₹15.75; record date 4-Nov-2026'],
  ],
  src: [SRC.axis, SRC.pl, SRC.filing, SRC.ani],
};

// No earnings-call transcript was found for the quarter; the company's words are from the filing, the rest is the street.
const quotes = [
  ['Coal India, board outcome (29-Oct-2026)', 'Declared 2nd Interim Dividend for the Financial Year 2026-27 @ Rs. 10.25 per equity share.', 'ani'],
  ['Axis Securities (30-Oct-2026)', 'EBITDA came in at Rs 8,499 Cr (up 29% YoY) ... missing consensus estimates by 13%.', 'axis'],
  ['Axis Securities (30-Oct-2026)', 'Near-term operating realizations face pressure from softening e-auction premiums, which moderated to 51% in Q2FY27 (vs. 57% YoY).', 'axis'],
  ['PL Capital (30-Oct-2026)', 'While EBITDA growth was modest at 4% in H1FY27, we expect it to accelerate to 17% in H2FY27.', 'pl'],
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
    ['Coal sold (MT)', [777.1, 804.3, 832.4], [784.5, 812.0, 840.4]],
    ['FSA price (₹/t)', [1445, 1460, 1475], BL.pFsa],
    ['E-auction price (₹/t)', [2380, 2400, 2420], BL.pEa],
    ['Other charges (₹/t)', [675, 690, 705], BL.otherChargesPerT],
    ['EBITDA per tonne (₹)', [565, 575, 585], BL.ebitdaPerT],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'COALINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volume carries a weak-premium quarter; costs absorb the gain. Target ₹430 unchanged, HOLD retained',
  verdict: `Ahead of our monsoon-quarter path on volume, behind the street on EBITDA. We cut FY27E EPS by ${Math.abs(r1((ne[0] / oe[0] - 1) * 100))}% and FY28E by ${Math.abs(r1((ne[1] / oe[1] - 1) * 100))}%; the target stays at ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: HOLD.`,
  takeaways: [
    `Offtake 186.3 MT (+12% YoY) drove revenue to ₹${n0(act.rev)} cr (+21% YoY), 5% above our path and 6% above the CNBC-TV18 poll. E-auction volume rose ~51% to ~23 MT as pithead stocks were drawn down to 66.6 MT (−49% since March).`,
    `EBITDA ₹${n0(act.ebitda)} cr (₹456/t incl. the ₹1,105 cr stripping credit) beat our ₹${n0(est.ebitda)} cr but missed the poll's ₹9,220 cr by 8%: contract mining +18%, materials +60% and employee cost +8% YoY (the NCWA-XII wage revision runs from 1-Jul-2026). Owners' PAT ₹${n0(act.pat)} cr (+53%) beat the poll by 1.5% on higher other income.`,
    'Price was the weak spot: e-auction ₹2,283/t, flat YoY and −1.5% QoQ, a 51% premium over FSA (57% a year ago; our FY27E assumed ~65%). FSA realisation rose 3.8% to ₹1,510/t on grade mix.',
    `What changed: more volume (FY27E 784 MT, was 777) and higher levies in revenue, but a lower e-auction price and EBITDA per tonne (₹548, was ₹565). FY27E revenue +4%, EBITDA −2%, PAT −2%. The 4x Sep-28E EV/EBITDA multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the volume half of our initiation thesis and undercuts the price half. Offtake ran 12% ahead of last year as power plants restocked into a strong generation season, but Coal India sold its extra e-auction tonnes at a lower premium (51%) than we had assumed for the year (~65%). Pithead stocks are now 66.6 MT, so H2 offtake has to come from production, which fell 2% in H1.',
    'Costs are the bigger issue. Employee cost rose 7% QoQ in the first quarter of the NCWA-XII wage revision, and contract-mining and material costs rose faster than volume. H1 EBITDA per tonne was ₹535; we assume ~₹560 in H2 (H2FY26: ~₹569) with seasonally better e-auction prices, for FY27E ₹548 (was ₹565) and ₹565/₹575 in FY28-29E (was ₹575/₹585).',
    `Net: revenue rises 4-5% a year on volume and pass-through levies, while EBITDA falls ~1-2% and margins drop 110-140 bp, partly a mix effect of levies in revenue. The target is unchanged at ₹${n0(V.tp)} (the EV/EBITDA value moves by under ₹1 and rounds to the same ₹10), but the price has fallen ~8% since our initiation, so the upside is now ${Math.round(up)}%: still a HOLD, with a ~${r1(M.forecast.assumptions.payout[0] * ne[0] / 100 / M.price.last * 100)}% dividend yield as support.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (4x Sep-28E EV/EBITDA, derived at initiation from Coal India's own forward-multiple history and the street's 4.5-6x). One month on, only the earnings change and nothing rolls forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 30-Oct-2026 close of ₹${n0(M.price.last)}. Post-results broker targets we found sit at ₹465-522 (PL ₹465, Axis ₹470, two others reported at ₹501 and ₹522): our target is below all of them because we use a lower multiple (4x vs 5-6x).`,
    scen: [['Bear', SC.bear.tp, '3x: premium falls to ~35%, wage cost ~₹5,000 cr a year, no price rise; ~₹510/t'], ['Base', V.tp, '4x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '5x: premium back to 75-80%, a notified FSA price increase; ~₹640/t']],
  },
  risks: [
    'E-auction premium stays near 50% or falls further as power-plant stocks rebuild (each ₹100/t on ~100 MT ≈ ₹1,000 cr EBITDA).',
    'NCWA-XII settlement larger than our ~₹2,300 cr (FY27E) / ₹3,000 cr a year provision, with no notified price increase to offset it.',
    'Volume: production fell 2% in H1 and pithead stocks are down to 66.6 MT; renewables and captive mines cap demand.',
    'Upside risk: an FSA price increase alongside the wage settlement, or a hot summer that lifts e-auction prices.',
    'Government sell-down (OFS) and new capital calls (gasification JVs, critical minerals abroad via CIL Global).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results and board outcome, results-day news and poll, the 30-Oct-2026 Axis Securities and PL Capital result notes, and the 30-Oct closing price (Screener.in). No earnings-call transcript was found for the quarter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`COALINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda}/${act.pat}`);
