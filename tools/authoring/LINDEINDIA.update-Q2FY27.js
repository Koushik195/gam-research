// Linde India Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results; the board meeting
// ended at 16:15 IST, after the market close). Writes data/raw/LINDEINDIA/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/LINDEINDIA.json; the old estimates are
// the initiation's (history.json); the implied Q2 estimate uses the initiation's FY27E forecasts
// (research/versions/2026-09-30-initiation.json). Usage:
//   node src/model.js LINDEINDIA && node tools/authoring/LINDEINDIA.update-Q2FY27.js && node src/model.js LINDEINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LINDEINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LINDEINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const VER = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`LINDEINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close). Linde India holds no earnings call; the company's results PDF and the
// BSE/NSE filing could not be fetched (the company asset URL for this quarter returns not-found), so the results are
// taken as reported on results day; segment results are not in our sources.
const SRC = {
  tb: { t: 'Trade Brains, 4-Nov-2026 11:24 IST: Q2FY27 results, cost lines, H1, Kalinganagar completion, intraday price', url: 'https://tradebrains.in/indian-markets/linde-india-q2-fy27-revenue-grows-123-net-profit-falls-305-amid-margin-pressure-12781843' },
  iw: { t: 'Investywise, outcome of board meeting 3-Nov-2026 (14:45-16:15 IST), from the BSE filing', url: 'https://www.investywise.com/linde-india-board-meeting-results-and-financial-updates/' },
  scr: { t: 'Screener.in quarterly results and balance sheet (consolidated; Sep-2026 half-year) and daily price (4-Nov-2026 close ₹6,390.5)', url: 'https://www.screener.in/company/LINDEINDIA/consolidated/' },
  gw: { t: 'gasworld, Linde India buys two ASUs from Tata Steel (deal background, Sep-2024)', url: 'https://www.gasworld.com/story/linde-india-buys-two-asus-from-tata-steel/2143789.article' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less the reported Q1FY27 gives the remaining nine months
// (revenue ₹2,312 cr, EBITDA ₹661 cr). Revenue: Q2's FY26 share of Q2-Q4 sales (₹644 cr of ₹1,959 cr, 32.9%).
// EBITDA: the nine-month margin (28.6%). PAT: plus a quarter of FY27E other income, less a third of the remaining
// FY27E depreciation and interest, tax 25.5%.
const old = init.estimates, A0 = VER.assumptions;
const q1 = { rev: 694.36, ebitda: 201, pat: 104.59, eps: 12.26, dep: 62, int: 6 };
const y = { rev: 644.19, ebitda: 282.32, pat: 171.0, eps: 20.05 };
const rem = { rev: old.sales[0] - q1.rev, ebitda: old.ebitda[0] - q1.ebitda };
const est = { rev: rem.rev * 644.19 / (644.19 + 701 + 614) };
est.ebitda = est.rev * rem.ebitda / rem.rev;
est.pat = (est.ebitda + 35.5 / 4 - (292 - q1.dep) / 3 - (A0.interest[0] - q1.int) / 3) * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const act = { rev: 723.20, ebitda: 231.58, pat: 118.81, eps: 13.93, oi: 11, dep: 67, int: 16, pbt: 159 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0', note: 'Q2FY26 includes a ₹90 cr provision reversal (₹192 cr before it)' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less reported Q1FY27, split by FY26 seasonality: revenue 32.9% of the remaining nine months (Q2's FY26 share), EBITDA at the nine-month margin of ${r1(rem.ebitda / rem.rev * 100)}%, other income a quarter and depreciation and interest a third of the rest of FY27E, tax 25.5%. Q2FY26 EBITDA and PAT include a ₹90 cr reversal of an earlier provision: before it, EBITDA rose ~21% YoY and PAT ~14%. No consensus figure was found (no published poll or broker preview).`,
  src: [SRC.tb, SRC.scr, SRC.iw],
};

const ops = {
  verticals: [
    ['Revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / y.rev - 1) * 100)],
    ['EBITDA (reported)', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / y.ebitda - 1) * 100)],
    ['EBITDA before the Q2FY26 reversal', null, r1((act.ebitda / (y.ebitda - 90) - 1) * 100)],
    ['PAT', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / y.pat - 1) * 100)],
    ['H1 revenue', null, r1((1417.56 / 1215 - 1) * 100)],
  ],
  geos: [
    ['Depreciation', r1((act.dep / q1.dep - 1) * 100), r1((act.dep / 56 - 1) * 100)],
    ['Finance cost', r1((act.int / q1.int - 1) * 100), null],
    ['Other income', r1((act.oi / 7 - 1) * 100), r1((act.oi / 6 - 1) * 100)],
  ],
  kpis: [
    ['Kalinganagar Phase II ASUs', '2 x 1,800 TPD', '', 'Bought from Tata Steel; conveyance and supply from 30-Sep-2026'],
    ['Power and fuel (₹ cr)', '~128', '', '₹41.5 cr in Q2FY26: pass-through power on new on-site plants'],
    ['Other expenses (₹ cr)', '~316', '', '₹196 cr in Q2FY26'],
    ['Borrowings (₹ cr)', '1,026', '79', 'Sep-2026 vs Mar-2026: the Kalinganagar purchase is debt-funded'],
    ['Net fixed assets (₹ cr)', '3,553', '2,093', 'Sep-2026 vs Mar-2026; CWIP ₹1,091 cr (₹1,343 cr)'],
    ['Net worth (₹ cr)', '4,388', '4,266', 'Sep-2026 vs Mar-2026, after the ₹102 cr FY26 dividend'],
    ['Tax rate (%)', '25', '25', 'Q2 vs Q1'],
    ['Earnings call', 'none', '', 'Linde India does not hold results calls'],
  ],
  src: [SRC.tb, SRC.scr],
};

const quotes = [
  ['Trade Brains results report (4-Nov-2026)', 'The acquisition of two 1,800 TPD air separation units at Tata Steel\'s Kalinganagar Phase II project was completed, with supply beginning on 30 September 2026.', 'tb'],
  ['Trade Brains results report (4-Nov-2026)', 'Power and fuel cost rose to about ₹128 crore from ₹41.5 crore and other expenses to about ₹316 crore from ₹196 crore, while finance costs and depreciation increased.', 'tb'],
  ['Board meeting outcome (BSE filing, 3-Nov-2026, via Investywise)', 'The board approved the unaudited results for the quarter and half-year ended 30 September 2026; the meeting commenced at 2:45 p.m. and concluded at 4:15 p.m., with a limited review by Price Waterhouse & Co.', 'iw'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const g0 = A0.segments.find(s => s.key === 'gas'), g1 = A1.segments.find(s => s.key === 'gas');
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
    ['Gases revenue growth (%)', g0.growth, g1.growth],
    ['Gases segment EBITDA margin (%)', g0.marginPct, g1.marginPct],
    ['Capex (₹ cr)', A0.capex, A1.capex],
    ['Interest (₹ cr)', A0.interest, A1.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = r1(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100), px = M.price.last;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const fwdPe = r1(px / (0.5 * ne[1] + 0.5 * ne[2]));
const out = {
  symbol: 'LINDEINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin better, Kalinganagar bought on debt: more revenue, more interest. EPS cut 3-5%; at ~118x Sep-28E EPS, SELL retained',
  verdict: `Revenue ${Math.abs(r1((act.rev / est.rev - 1) * 100))}% below our path, EBITDA ${r1((act.ebitda / est.ebitda - 1) * 100)}% and PAT ${r1((act.pat / est.pat - 1) * 100)}% above it. The debt-funded Kalinganagar purchase lifts revenue but adds interest and depreciation: we cut FY27-29E EPS by ${Math.abs(Math.max(...epsChg))}-${Math.abs(Math.min(...epsChg))}% and the target by ${Math.abs(tpChg)}% to ₹${n0(V.tp)}. The stock rose 9% on 4-Nov to ₹${n0(px)}, ${Math.abs(upside)}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1((act.rev / y.rev - 1) * 100)}% YoY, +${r1((act.rev / q1.rev - 1) * 100)}% QoQ), ${Math.abs(r1((act.rev / est.rev - 1) * 100))}% below our path; H1 +16.7%. Power and fuel tripled YoY to ~₹128 cr as new on-site plants pass power through.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%; our ${r1(mg(est))}%). Reported EBITDA fell 18% YoY only because Q2FY26 held a ₹90 cr reversal; before it, EBITDA rose ~21%. PAT ₹${r1(act.pat)} cr (+13.6% QoQ) beat our ₹${n0(est.pat)} cr.`,
    'The purchase of Tata Steel Kalinganagar Phase II\'s two 1,800 TPD ASUs closed on 30-Sep-2026 with supply starting the same day. Borrowings rose to ₹1,026 cr (₹79 cr at Mar-2026); finance cost to ₹16 cr a quarter from ₹6 cr.',
    `What changed: gases growth to 14% in FY27-28E (was 11% / 12%) for the full Kalinganagar supply, gases margin 50 bp lower for pass-through power, capex ₹1,500 cr in FY27E (was ₹900 cr), interest roughly doubled. EPS ₹${r1(ne[0])} / ₹${r1(ne[1])} / ₹${r1(ne[2])} for FY27-29E (${epsChg.join('% / ')}%).`,
  ],
  results, ops, quotes,
  view: [
    'The operating quarter was better than our path: margin recovered 300 bp QoQ to 32% and EBITDA grew ~21% YoY on a like-for-like basis. Revenue was short of our seasonal split, mostly because Q2FY26 had been an unusually strong quarter; H1 revenue is 47% of our old FY27E, with Kalinganagar adding only from H2.',
    'The balance sheet has changed: Linde India has gone from near-zero debt to ₹1,026 cr of borrowings in six months to buy the Kalinganagar ASUs. That is the right deal for a gas company (long-term take-or-pay supply to India\'s largest steel site), but it is priced in our earnings: every rupee of new EBITDA in FY28E is largely absorbed by interest and depreciation, so EPS grows only ~6% in FY28E.',
    `Our case is unchanged: the business compounds at 10-15% revenue growth with stable margins, but the price already discounts much more. At ₹${n0(px)} the stock trades on ${fwdPe}x Sep-28E EPS against our 85x; the 9% results-day rally widened the gap. We keep SELL.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (85x Sep-28E P/E: the stock's 114.5x median forward P/E since Apr-2021 cut by the ~25% de-rating of Indian industrial compounders, set at initiation) and roll nothing forward: the quarter changes the earnings and the debt, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg}%), ${Math.abs(upside)}% below the 4-Nov-2026 close of ₹${n0(px)}. The stock rose 9.3% on 4-Nov (₹5,848.5 on 3-Nov), and is ${r1((px / prev.price - 1) * 100)}% above the ₹${n0(prev.price)} at initiation. We found no broker target published after the results.`,
    scen: [['Bear', SC.bear.tp, '42x: steel capex slows, merchant prices fall, project start-ups slip'], ['Base', V.tp, '85x Sep-28E'], ['Bull', SC.bull.tp, '115x: all large ASUs on time, merchant liquid tight, legal overhang fades']],
  },
  risks: [
    'Upside: the market keeps paying 115-130x for Linde parentage and India\'s industrial-gas growth; Kalinganagar and the next ASUs (Dahej, SAIL Rourkela, Electrosteel Bokaro) start earning faster than we assume.',
    'Upside: Project Engineering converts its ~₹2,000 cr order book (semiconductor fabs, refinery ASUs) faster and at higher margins.',
    'Downside: steel capex slows or start-ups slip; INOX, Air Liquide and Air Water add merchant capacity and liquid prices fall.',
    'Downside: higher debt and interest if capex stays above operating cash flow; the SEBI/SAT related-party matter with Praxair.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results (board meeting ended 16:15 IST, after the market close) as reported on 4-Nov (Trade Brains), the BSE board-meeting outcome, Screener.in\'s quarterly table and Sep-2026 balance sheet, and the 4-Nov closing price (Screener.in daily series). Linde India held no earnings call. The exchange filing\'s segment table and the Kalinganagar consideration could not be reached; segment results are not in our sources.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LINDEINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}; fwd PE ${fwdPe}`);
