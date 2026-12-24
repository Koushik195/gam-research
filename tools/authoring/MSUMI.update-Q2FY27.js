// Motherson Sumi Wiring India (MSWIL) Q2FY27 results update (dated 2-Nov-2026: the board approved the results on
// Friday 30-Oct-2026 and the earnings call was held that evening, so the first trading day after them is Monday 2-Nov-2026).
// Writes data/raw/MSUMI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MSUMI.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js MSUMI && node tools/authoring/MSUMI.update-Q2FY27.js && node src/model.js MSUMI
// Does NOT touch initiation.json (the initiation authoring script tools/authoring/MSUMI.js must not be re-run).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MSUMI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MSUMI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`MSUMI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026). The call was held on 30-Oct-2026; its transcript was filed on
// 4-Nov-2026, so quotes are cited to the call itself (audio on the company site the same evening).
const SRC = {
  deck: { t: 'MSWIL Q2 FY2026-27 results presentation and press release, filed with BSE/NSE 30-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/dfd283f5-b207-46b3-a5c8-e352defc1791.pdf' },
  call: { t: 'MSWIL Q2FY27 results conference call, 30-Oct-2026 (audio on mswil.motherson.com; transcript filed with BSE/NSE later)', url: 'https://www.mswil.motherson.com/storage/Analyst-Call-Transcripts/2026-27/Q2/MSWIL-Q2-call-FY2026-27.mp3' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily price series (2-Nov-2026 close ₹38.78)', url: 'https://www.screener.in/company/MSUMI/' },
};

// GAM's Q2 estimate = the quarterly path stated at initiation (assumptions._revenueWhy / _marginWhy): revenue ₹3,550 cr
// in Q2, EBITDA margin ~8.5% for Q2-Q4; depreciation ₹61 cr (Q1 ₹60 cr), interest FY27E ₹34 cr / 4, other income
// ~₹1.2 cr a quarter after Q1, tax 25.2%; EPS on the model share count.
const est = { rev: 3550 };
est.ebitda = est.rev * 0.085; est.dep = 61; est.int = 34 / 4; est.oi = 1.2;
est.pbt = est.ebitda - est.dep - est.int + est.oi; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
const act = { rev: 4053.8, ebitda: 374, dep: 61, int: 15, oi: 1, pbt: 299, pat: 223.4, eps: 0.34 };
const q1 = { rev: 3407, ebitda: 258, dep: 60, int: 8, oi: 5, pbt: 195, pat: 145, eps: 0.22 };
const q2fy26 = { rev: 2762, ebitda: 280, dep: 53, int: 6, oi: 1, pbt: 221, pat: 165, eps: 0.25 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Standalone (MSWIL has no subsidiaries). GAM est. = the initiation\'s stated path: revenue ₹3,550 cr, EBITDA margin 8.5%, depreciation ₹61 cr, interest ₹8.5 cr, other income ₹1.2 cr, tax 25.2%. Finance cost ₹15 cr vs our ₹8.5 cr (Q1 ₹8 cr) and depreciation ₹61 cr (in line) sit between EBITDA and PBT. No pre-results consensus found on file. Copper added ~12 points of the 47% YoY revenue growth (CFO).',
  src: [SRC.deck, SRC.call, SRC.scr],
};

// The page labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" headers (TCS layout): here
// they are the P&L lines and industry/commodity drivers, QoQ % and YoY % as reported (gap reported to Team A).
const ops = {
  verticals: [['Revenue', 19.0, 46.8], ['Revenue ex copper inflation (CFO)', null, 35], ['EBITDA', 45.0, 33.6], ['PBT', 53.3, 35.3], ['PAT', 54.1, 35.4], ['H1FY27 revenue', null, 42.0], ['H1FY27 EBITDA', null, 20.6]],
  geos: [['PV industry volumes', 14, 25], ['LME copper (US$/t)', 6.0, 44.2], ['Copper (₹/kg)', 6.1, 53.9], ['INR/US$ (average)', 1.1, 9.6]],
  kpis: [
    ['EBITDA margin (%)', '9.2', '7.6', 'Four-quarter high; Q2FY26 10.1%. H1FY27 8.5% (H1FY26 10.0%)'],
    ['EV share of revenue (%)', '10.0', '8.5', 'H1FY27 9.3%'],
    ['Copper (₹/kg, average)', '1,430', '1,348', '+54% YoY; recovered with a ~3-month lag from most customers'],
    ['Greenfields (Kharkhauda, Gujarat, Pune)', 'Optimal', 'Ramping', 'Now reported with the base plants; no separate disclosure'],
    ['Working-capital debt (₹ cr)', '101', '10 (Mar-26)', 'Cash ₹43 cr; net debt ₹58 cr before leases'],
    ['Net debt incl. leases (₹ cr)', '253', '167 (Mar-26)', 'Lease liabilities ₹195 cr'],
    ['Capex guidance FY27 (₹ cr)', '~200', '~200', 'FY28 not yet quantified; expansion mode at ~80% utilisation'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Laksh Vaaman Sehgal, Director', 'EBITDA margins stood at 9.2% improving from 7.6% in Q1 through continued focus on operational efficiencies which led to a resilient performance while headwinds from higher copper prices, minimum wage revisions and other inflationary pressures remain.', 'call'],
  ['Gulshan Pahuja, CFO', 'The revenue growth is 47% in which the copper growth contains 12%. If you just take out the copper inflation ... the revenue growth is 35% and ... growth in EBITDA is 34%.', 'call'],
  ['V.C. Sehgal, Chairman', 'These things are under negotiation with the customers, and you will see normally three months or six months lag is there. So, within this financial year, we will report better numbers.', 'call'],
  ['Pankaj Mital, Whole-time Director, SAMIL', 'We do believe that there should be continuous growth as we move forward. But the range of growth in terms of percentages may not be as wide as what was with respect to last year.', 'call'],
  ['Anurag Gahlot, COO', 'Now, we are operating at a very optimal utilization level. So, now, I can just tell you that there are no Greenfield at this moment.', 'call'],
  ['Pankaj Mital, Whole-time Director, SAMIL', 'When the customers are compensating us for these increases, then it\'s a numerator denominator effect. So, whereas the margins remain healthy, it\'s still as a percentage you may optically see that it has something like what you are seeing today.', 'call'],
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
    ['Revenue growth (%)', [23, 14, 13], AS.revenueGrowth],
    ['EBITDA margin (%)', [8.3, 9.1, 9.4], AS.ebitdaMargin],
    ['Interest (₹ cr)', [34, 34, 34], AS.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'MSUMI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A clean beat: revenue +47%, margin back to 9.2% as the greenfields mature. EPS up ${Math.round(epsChg[2])}-${Math.round(epsChg[0])}%, target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `Revenue 14% and PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E EPS by ${Math.round(epsChg[2])}-${Math.round(epsChg[0])}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a 10% rise on results day, ₹${r1(M.price.last)} still leaves ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+47% YoY, +19% QoQ) vs our ₹${n0(est.rev)} cr. Copper pass-through explains ~12 points; the rest is volume (PV industry +25% YoY, +14% QoQ after the GST cut), premiumisation and new EV/ICE programmes. EVs were 10% of revenue (Q1 8.5%).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 9.2% (Q1 7.6%, our 8.5%): the three greenfields are at "optimal" utilisation and fixed costs were held, even though copper rose another 6% QoQ and NCR minimum-wage claims are still under negotiation.`,
    `PAT ₹${n0(act.pat)} cr (+35% YoY, +54% QoQ) vs our ₹${n0(est.pat)} cr. The only soft spot: finance cost doubled to ₹15 cr as working-capital debt rose to ₹101 cr (₹10 cr in March).`,
    `What changed: FY27E revenue +11% and margin +70 bp; FY28-29E EPS +${Math.round(epsChg[1])}% / +${Math.round(epsChg[2])}% on the higher base. Method and 38.5x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the initiation\'s main worry, margins, earlier than we expected. We had assumed ~8.5% for Q2-Q4 as the copper lag unwound slowly and the wage increase was absorbed; MSWIL printed 9.2% with the copper and wage claims still pending. Management says recoveries come with a 3-6 month lag and that "within this financial year, we will report better numbers". On the CFO\'s split, revenue ex copper grew ~35% and EBITDA 34%: the base business is not losing margin, copper is diluting the ratio.',
    'Revenue: H1 is ₹7,461 cr. We assume ₹4,100 cr in Q3 (festive, against a GST-cut base of ₹2,887 cr) and ₹4,150 cr in Q4 (copper +6% QoQ passes through a quarter later), giving FY27E ₹15,725 cr (+37%, was +23%). FY28-29E growth is cut to 11% / 12% (was 14% / 13%) because FY27 carries both the post-GST volume surge and higher copper; management itself expects growth rates to narrow. FY28E revenue is still ~8% above the initiation.',
    `Margins: FY27E 9.0% (H1 8.5%, H2 ~9.4%), FY28-29E 9.4% / 9.6% (was 9.1% / 9.4%). Interest is raised to ₹50 cr in FY27E on the working-capital build. Net effect: FY27-29E EPS +${Math.round(epsChg[0])}% / +${Math.round(epsChg[1])}% / +${Math.round(epsChg[2])}%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (38.5x Sep-28E EPS: MSWIL's own forward-P/E median since listing, de-rated with auto components) and roll nothing forward: one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${r1(M.price.last)} (up 10.4% from ₹35.14 on 30-Oct). The cross-checks are lower (EV/EBITDA ₹${Math.round(ev.value)}, DCF ₹${Math.round(dcf.value)}): the target rests on the market continuing to pay a premium multiple for this franchise.`,
    scen: [['Bear', SC.bear.tp, '34x: GST-cut boost fades, copper lag never closes, margin ~8%'], ['Base', V.tp, '38.5x Sep-28E'], ['Bull', SC.bull.tp, '42x: wage and copper fully recovered, margin back to ~10.5%']],
  },
  risks: [
    'PV demand: H2FY27 laps the GST-cut base; a flattening of car production would hit volumes quickly (Maruti Suzuki is ~40% of revenue).',
    'Copper: prices still rising (+6% QoQ in Q2); the 3-6 month lag hurts margins while prices climb, and customers may push for shorter resets only on the way down.',
    'Wage recovery: NCR minimum-wage claims are under negotiation; partial recovery would cap margins near 9%.',
    'Valuation: the target relies on a 38.5x P/E; the EV/EBITDA and DCF cross-checks are lower, and the street uses 30-35x.',
    'Related-party costs (royalty, management and support fees to SAMIL and Sumitomo, ~2.4% of revenue) and working-capital debt rising with copper.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, presentation and press release, the 30-Oct-2026 earnings call, and the 2-Nov-2026 closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MSUMI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg.map(r1).join('/')}`);
