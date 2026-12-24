// ETERNAL Q2FY27 results update (dated 22-Oct-2026, the trading day after the 21-Oct-2026 results).
// Writes data/raw/ETERNAL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ETERNAL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ETERNAL && node tools/authoring/ETERNAL.update-Q2FY27.js && node src/model.js ETERNAL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ETERNAL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ETERNAL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-22';
if (M.meta.asOf !== DATE) throw new Error(`ETERNAL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 22-Oct-2026).
const SRC = {
  letter: { t: 'Eternal Q2FY27 shareholders\' letter and results, 21-Oct-2026 (filed with BSE/NSE)', url: 'https://b.zmtcdn.com/investor-relations/Eternal_Limited_Shareholders_Letter_Q2FY27_Results.pdf' },
  nt: { t: 'NiftyTrader, 21-Oct-2026 (Reuters/LSEG and CNBC-TV18 profit consensus)', url: 'https://www.niftytrader.in/markets/?p=32430' },
  bt: { t: 'Business Today, 22-Oct-2026 (post-results brokerage targets; consensus target ₹381)', url: 'https://www.businesstoday.in/markets/stocks/story/eternal-shares-clsa-sets-highest-target-post-q2-results-macquarie-has-the-lowest-562941-2026-10-22' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/ETERNAL/consolidated/' },
};

// GAM's implied Q2FY27 estimate: each segment's NOV/revenue grows YoY at the initiation's FY27E rate
// (food 20%, Blinkit 72%, District 40%), with FY27E % of NOV for adjusted revenue and adjusted EBITDA;
// Hyperpure and Others at a quarter of FY27E; reconciliation at a quarter of FY27E. Reported EBITDA adds a
// quarter of the FY27E rent add-back (₹1,300 cr) less a quarter of FY27E ESOP (₹1,000 cr); other income,
// depreciation and finance cost at a quarter of FY27E; tax 58% (the initiation's FY27E rate).
const q2fy26 = { foodNov: 9423, qcNov: 11679, goNov: 2063, b2cNov: 23164, rev: 13590, adjRev: 13968, adjE: 224, foodAE: 503, qcAE: -156, goAE: -63, ebitda: 239, pat: 65, eps: 0.07 };
const q1 = { foodNov: 10769, qcNov: 17132, goNov: 3218, b2cNov: 31120, rev: 20211, adjRev: 20648, adjE: 555, foodAE: 606, qcAE: 102, goAE: -65, ebitda: 594, pat: 92, eps: 0.10 };
const act = { foodNov: 11445, qcNov: 20940, goNov: 3259, b2cNov: 35644, rev: 24138, adjRev: 24621, adjE: 666, foodAE: 627, qcAE: 184, goAE: -64, hpRev: 1154, hpAE: 10, othRev: 132, othAE: -91, ebitda: 752, oi: 351, dep: 625, int: 155, pbt: 323, pat: 125, eps: 0.13 };
const est = { foodNov: q2fy26.foodNov * 1.20, qcNov: q2fy26.qcNov * 1.72, goNov: q2fy26.goNov * 1.40 };
est.b2cNov = est.foodNov + est.qcNov + est.goNov;
est.foodAE = est.foodNov * 0.056; est.qcAE = est.qcNov * 0.010; est.goAE = est.goNov * -0.02;
const hpQ = 5366 * 0.82 / 4, othQ = 87 * 5.5 / 4;
est.adjE = est.foodAE + est.qcAE + est.goAE + hpQ * 0.006 + othQ * -0.83;
est.adjRev = est.foodNov * 0.325 + est.qcNov * 0.915 + est.goNov * 0.10 + hpQ + othQ;
est.rev = est.adjRev + (-1539 * 1.2) / 4;
est.ebitda = est.adjE + 1300 / 4 - 1000 / 4;
est.pbt = est.ebitda + 1348.5 / 4 - 2405.8 / 4 - 650 / 4;
est.pat = est.pbt * (1 - 0.58); est.eps = est.pat / sh;
const pm = (a, b) => a / b * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'B2C NOV (₹ cr)', a: act.b2cNov, e: est.b2cNov, c: null, y: q2fy26.b2cNov, q: q1.b2cNov, f: 'n0' },
    { k: 'Food delivery NOV (₹ cr)', a: act.foodNov, e: est.foodNov, c: null, y: q2fy26.foodNov, q: q1.foodNov, f: 'n0' },
    { k: 'Blinkit NOV (₹ cr)', a: act.qcNov, e: est.qcNov, c: null, y: q2fy26.qcNov, q: q1.qcNov, f: 'n0' },
    { k: 'District NOV (₹ cr)', a: act.goNov, e: est.goNov, c: null, y: q2fy26.goNov, q: q1.goNov, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Adjusted EBITDA (₹ cr)', a: act.adjE, e: est.adjE, c: null, y: q2fy26.adjE, q: q1.adjE, f: 'n0' },
    { k: 'Food adj. EBITDA (% of NOV)', a: pm(act.foodAE, act.foodNov), e: 5.6, c: null, y: pm(q2fy26.foodAE, q2fy26.foodNov), q: pm(q1.foodAE, q1.foodNov), f: 'pct', bp: true },
    { k: 'Blinkit adj. EBITDA (% of NOV)', a: pm(act.qcAE, act.qcNov), e: 1.0, c: null, y: pm(q2fy26.qcAE, q2fy26.qcNov), q: pm(q1.qcAE, q1.qcNov), f: 'pct', bp: true },
    { k: 'Reported EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 271, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus = Reuters/LSEG average' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarter implied by the initiation: each segment\'s NOV up YoY at its FY27E rate (food 20%, Blinkit 72%, District 40%), FY27E margins (food 5.6%, Blinkit 1.0%, District −2.0% of NOV), other lines at a quarter of FY27E, tax 58%. Consensus PAT: Reuters/LSEG ₹271 cr (CNBC-TV18 poll ₹250 cr); no consensus found for NOV or EBITDA. Q2 tax ₹198 cr on PBT ₹323 cr (61%).',
  src: [SRC.letter, SRC.scr, SRC.nt],
};

const yo = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page labels these columns "QoQ CC / YoY CC" (built for TCS): here they are plain QoQ / YoY growth in ₹.
  verticals: [
    ['NOV: Food delivery', yo(act.foodNov, q1.foodNov), 21.5],
    ['NOV: Quick commerce (Blinkit)', 22.2, 79.3],
    ['NOV: Going-out (District)', 1.3, 58.0],
    ['NOV: B2C total', yo(act.b2cNov, q1.b2cNov), 53.9],
    ['Revenue: Hyperpure (like-for-like)', yo(1154, 1034), 22.7],
    ['Adjusted revenue (like-for-like)', 16, 58],
  ],
  geos: [
    ['Adj. EBITDA: Food delivery', yo(627, 606), 24.7],
    ['Adj. EBITDA: Blinkit (₹184 cr)', yo(184, 102), null],
    ['Adj. EBITDA: District (loss ₹64 cr)', null, null],
    ['Adj. EBITDA: Others (loss ₹91 cr)', null, null],
    ['Adj. EBITDA: Consolidated', yo(666, 555), 197],
  ],
  kpis: [
    ['Blinkit stores (period end)', '2,751', '2,443', '308 net adds; target raised to 3,500+ by Mar-27, ~5,000 by Mar-28'],
    ['Blinkit orders (mn)', '398.9', '331', 'Net average order value ₹525 (Q1 ₹518)'],
    ['Blinkit NOV per store per day (₹ \'000)', '902', '827', 'Mature cities above 5% adj. EBITDA margin'],
    ['Blinkit monthly transacting customers (mn)', '37.0', '31.8', ''],
    ['Food monthly transacting customers (mn)', '28.0', '27.2', '+16% YoY'],
    ['Food adj. EBITDA (% of NOV)', '5.5', '5.6', 'Reinvesting in growth'],
    ['District adj. EBITDA (% of NOV)', '(2.0)', '(2.0)', 'Breakeven guidance (4-6 quarters from Jan-26) on track'],
    ['Hyperpure restaurant customers (\'000)', '~85', 'n.a.', '62,000 a year earlier'],
    ['Cash balance (₹ cr)', '16,475', '18,288', 'Down ₹1,813 cr: festive inventory, payables timing, tax, MTM'],
  ],
  src: [SRC.letter],
};

const quotes = [
  ['Deepinder Goyal, CEO', 'Our long-term expectation for food delivery has always been 20%+ annual growth, and the last two quarters have brought us back to that range.', 'letter'],
  ['Akshant Goyal, CFO', 'We now expect to cross 3,500 stores by March 2027, and our current plans point to about 5,000 stores by March 2028.', 'letter'],
  ['Akshant Goyal, CFO', 'We expect Adjusted EBITDA margins to keep improving through this expansion. New stores weigh on margins (and more so on Contribution) in their early months.', 'letter'],
  ['Akshant Goyal, CFO', 'We are tracking ahead of it so far, but it is too early to revise it upwards. (On the 60% Blinkit NOV CAGR guidance.)', 'letter'],
  ['Albinder Dhindsa, CEO Blinkit', 'We could add customers much faster by leaning on price, but those customers usually leave when the discount ends.', 'letter'],
  ['Akshant Goyal, CFO', 'Across our more contested markets, new stores are clearing our return thresholds even at today\'s level of competitive intensity.', 'letter'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
// Initiation drivers (assumptions.json as of 30-Sep-2026).
const A0 = { taxRate: [58, 25, 25], segments: [{ key: 'food', growth: [20, 18, 17], marginPct: [5.6, 5.8, 5.9] }, { key: 'qc', growth: [72, 55, 45], marginPct: [1, 2.2, 3.4] }, { key: 'go', growth: [40, 35, 30], marginPct: [-2, -0.8, 0.3] }] };
const g = (A, k) => A.segments.find(s => s.key === k);
const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Food NOV growth (%)', g(A0, 'food').growth, g(A1, 'food').growth],
    ['Food adj. EBITDA margin (% NOV)', g(A0, 'food').marginPct, g(A1, 'food').marginPct],
    ['Blinkit NOV growth (%)', g(A0, 'qc').growth, g(A1, 'qc').growth],
    ['Blinkit adj. EBITDA margin (% NOV)', g(A0, 'qc').marginPct, g(A1, 'qc').marginPct],
    ['District NOV growth (%)', g(A0, 'go').growth, g(A1, 'go').growth],
    ['Tax rate (%)', A0.taxRate, A1.taxRate],
  ],
};

const part = n => V.sotp.parts.find(p => p.name.startsWith(n));
const fd = part('Food'), qc = part('Quick'), go = part('Going'), hp = part('B2B'), ot = part('Others');
const nc = V.sotp.parts.filter(p => /Net cash|lease/.test(p.name)).reduce((s, p) => s + p.perShare, 0);
const ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'ETERNAL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Blinkit steps on the gas: 3,500 stores by March. NOV ahead, profit held back by tax; upgrade to BUY',
  verdict: `Order growth beat our path in all three B2C businesses; adjusted EBITDA was 3% short and PAT 11% short (tax), and well below the ₹271 cr consensus. We raise Blinkit NOV and the target 4% to ₹${n0(V.tp)}; after a ${Math.round((1 - M.price.last / prev.price) * 100)}% fall since initiation the stock at ₹${n0(M.price.last)} offers ${Math.round(V.upside)}% upside: upgrade to BUY.`,
  takeaways: [
    `B2C NOV ₹${n0(act.b2cNov)} cr (+54% YoY, +15% QoQ), ${r1((act.b2cNov / est.b2cNov - 1) * 100)}% above our path. Blinkit NOV +79% YoY (+22% QoQ) with a record 308 stores; food +21.5% YoY, a fifth quarter of acceleration; District +58%.`,
    `Adjusted EBITDA ₹666 cr (+197% YoY, +20% QoQ) vs our ₹${n0(est.adjE)} cr: Blinkit 0.9% of NOV (our 1.0%), food 5.5% (our 5.6%). PAT ₹125 cr (our ₹${n0(est.pat)} cr, consensus ₹271 cr): tax took 61% of PBT now that the parent's tax losses are used up.`,
    'Blinkit\'s store target moves to 3,500+ by Mar-27 (was 3,000) and ~5,000 by Mar-28; management expects NOV growth to pick up and margins to keep rising, with mature cities already above 5% of NOV.',
    'What changed: FY27E Blinkit NOV growth 72% → 80%, FY28E 55% → 58%; food and District growth up; FY27E tax 58% → 62%; capex up with stores. FY27E EPS −10% (tax), FY28-29E EPS +6%. Same SOTP and multiples.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two growth legs of the initiation thesis and adds a third. Food delivery is back at 20%+ (21.5%) with margins held near 5.5% of NOV; Blinkit grew 22% QoQ and its margin improved for a sixth quarter despite the fastest store additions yet. District grew 58% with a stable loss.',
    'The step-up is Blinkit\'s store plan: ~750 stores in H2FY27 and ~1,500 in FY28E. Management says new stores clear return thresholds even in contested markets, and the cash pile (₹16,475 cr) funds it. We lift FY27E NOV growth to 80% (Q3 +15% QoQ, Q4 +8%) and FY28E to 58%, but keep the margin path (1.0% / 2.2% / 3.4% of NOV) because new stores dilute contribution for several months. Capex rises by ₹300-600 cr a year.',
    'The profit miss is tax, not operations: PBT ₹323 cr was 3% below our path, but the parent now pays ~25% on food and treasury income while the subsidiaries\' losses cannot be offset (H1 rate 64%). FY27E PAT falls 10%; from FY28E Blinkit\'s own losses shelter its profits and the group rate normalises to ~25% in our model, which management has not guided to: a risk to FY28E EPS.',
  ],
  valuation: {
    rows: [
      ['Food delivery', `${fd.mult}x Sep-28E adj. EBITDA ₹${n0(fd.metric)} cr`, Math.round(fd.perShare)],
      ['Blinkit', `${qc.mult}x Sep-28E NOV ₹${n0(qc.metric)} cr`, Math.round(qc.perShare)],
      ['District', `${go.mult}x Sep-28E NOV, less ₹300 cr losses`, Math.round(go.perShare)],
      ['Hyperpure / Others', `${hp.mult}x Sep-28E sales / ${ot.mult} yrs of losses`, Math.round(hp.perShare + ot.perShare)],
      ['Net cash (incl. lease add-back)', 'End-FY27E', Math.round(nc)],
      ['SOTP (primary)', 'Rounded to ₹5', V.tp],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E reported EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (sum of the parts on Sep-28E) and every multiple from the initiation; three weeks on, only the estimates change. Blinkit's higher NOV adds ~₹${Math.round(qc.perShare - 197.2)} a share. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 22-Oct-2026 close of ₹${n0(M.price.last)}; the stock fell 2.5% on results day and a further 2.5% on 22-Oct. Street targets after the results run from ₹225 (Macquarie) to ₹513 (CLSA), consensus ₹381: our ₹${n0(V.tp)} sits just below the middle.`,
    scen: [['Bear', SC.bear.tp, 'Food ~15% growth at 30x; Blinkit price war keeps margin ~1-2%, ~1x NOV'], ['Base', V.tp, 'SOTP, Sep-28E'], ['Bull', SC.bull.tp, 'Food 42x; Blinkit ~65% growth to ~4.6% margin at 1.75x NOV']],
  },
  risks: [
    'Quick-commerce competition (Swiggy Instamart, Zepto, Flipkart Minutes, Amazon Now) turns into a renewed price war just as Blinkit adds ~1,800 stores in 18 months.',
    'New-store dilution: faster openings delay the margin climb to 2-3% of NOV we model for FY28-29E.',
    'Tax: the group rate stays well above 25% if subsidiary profits cannot use past losses as assumed.',
    'Food delivery: price-led entrants (Rapido\'s Ownly, Swiggy\'s Toing) or slower consumption cap growth below 20%.',
    'Regulation: gig-worker social-security levies, quick-commerce rules (dark stores, FDI in inventory), and ESOP dilution.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 22-Oct-2026: the 21-Oct-2026 results and shareholders\' letter, results-day news, post-results broker targets reported on 22-Oct-2026, and the 22-Oct closing price (Screener.in, NSE). No earnings call: Eternal answers questions in its shareholders\' letter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ETERNAL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est adjE ${Math.round(est.adjE)} vs 666, est PAT ${Math.round(est.pat)} vs ${act.pat}, est NOV ${Math.round(est.b2cNov)} vs ${act.b2cNov}, rev est ${Math.round(est.rev)}`);
