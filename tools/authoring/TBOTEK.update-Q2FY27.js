// TBO Tek Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 4-Nov-2026: the trading day after the 3-Nov-2026
// earnings call (results and shareholders' letter filed after market hours on 2-Nov-2026; BLS precedent). Writes
// data/raw/TBOTEK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/TBOTEK.json; old estimates are the initiation's (history.json), old drivers the frozen initiation model.
// Usage: node src/model.js TBOTEK && node tools/authoring/TBOTEK.update-Q2FY27.js && node src/model.js TBOTEK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TBOTEK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TBOTEK.json'), 'utf8'));
const Z = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'TBOTEK.json'), 'utf8')); // initiation as published
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`TBOTEK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const ZF = Z.forecast.F, ZA = Z.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 4-Nov-2026 close). The call was held on the evening of 3-Nov-2026; its transcript was filed
// later, so we cite the call date (TCS pilot precedent).
const SRC = {
  letter: { t: 'TBO Tek shareholders\' letter on Q2FY27 results (key financials and KPI tables, with and without Classic Vacations), filed with BSE/NSE 2-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=25d7ab26-f6c8-457b-9be2-15d9df3455ef.pdf' },
  call: { t: 'TBO Tek Q2 & H1 FY27 earnings call, 3-Nov-2026 (evening; transcript filed with BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=44add45b-fd55-49b3-bd20-d3e762a36e08.pdf' },
  eb: { t: 'Equity Bulls, "TBO Tek Ltd posts a strong Q2 FY27 performance", 2-Nov-2026 20:37 IST', url: 'https://www.equitybulls.com/news/378348/tbo-tek-ltd-posts-a-strong-q2-fy27-performance' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes (30-Oct ₹1,532.20, 2-Nov ₹1,593.50, 3-Nov ₹1,594.40, 4-Nov ₹1,526.30)', url: 'https://www.screener.in/company/TBOTEK/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's stated path. Organic airlines and hotels: Q2FY26 GTV (now disclosed:
// Rs3,236 cr / Rs5,665 cr) grown at the FY27E rates (12% / 21%), at FY27E take rates (2.25% / 8.1%) and GP/GTV (1.2% / 5.45%).
// Classic Vacations (CV): FY27E GTV Rs4,381 cr less Q1 actual (Rs1,236 cr) less Q3-Q4 at H2FY26 +8% (the initiation's run-rate
// growth), leaving Q2 (the seasonal low) at ~Rs892 cr, at 25.5% / 13%. SG&A before ESOP: organic Q2FY26 Rs259.4 cr +11.5%, CV a
// third of the FY27E Rs462 cr left after Q1 (Rs123.4 cr); ESOP a third of what was left after Q1. D&A, finance cost and other
// income a quarter of FY27E; no FX loss or exceptional item; tax 18.5%.
const IA = k => ZA.segments.find(s => s.key === k);
const est = { airG: 3236.1 * (1 + IA('air').growth[0] / 100), hotG: 5664.9 * (1 + IA('hot').growth[0] / 100) };
est.cvG = IA('cv').base * (1 + IA('cv').growth[0] / 100) - 1235.9 - 2086 * 1.08;
est.org = est.airG + est.hotG; est.gtv = est.org + est.cvG;
const rp = k => IA(k).revPct[0] / 100, gp = k => IA(k).marginPct[0] / 100;
est.rev = est.airG * rp('air') + est.hotG * rp('hot') + est.cvG * rp('cv');
est.gp = est.airG * gp('air') + est.hotG * gp('hot') + est.cvG * gp('cv');
est.sga = 259.4 * 1.115 + (462 - 123.4) / 3; est.esop = (ZA.esop[0] - 6.4) / 3;
est.ebitda = est.gp - est.sga - est.esop; est.adj = est.ebitda + est.esop;
est.pbt = est.ebitda - ZF.dep[0] / 4 - ZF.interest[0] / 4 + ZF.otherIncome[0] / 4; est.pat = est.pbt * (1 - ZA.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (letter, key financials and KPI tables). CV = consolidated less organic (net of TBO's Rs68.7 cr of sales into CV).
const act = { gtv: 11695.4, org: 10890.4, rev: 865.6, gp: 561.1, adj: 152.4, ebitda: 144.6, pat: 76.0, fx: 8.9, exc: 8.1 };
const q1 = { gtv: 11154.3, org: 9918.4, rev: 925.8, gp: 552.4, adj: 149.9, ebitda: 143.5, pat: 83.4 };
const ly = { gtv: 8901.0, org: 8901.0, rev: 567.5, gp: 363.3, adj: 104.0, ebitda: 88.1, pat: 67.5 };
[act, q1, ly].forEach(o => { o.eps = o.pat / sh; });
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'GTV (₹ cr)', a: act.gtv, e: est.gtv, c: null, y: ly.gtv, q: q1.gtv, f: 'n0' },
    { k: 'GTV, organic (₹ cr)', a: act.org, e: est.org, c: null, y: ly.org, q: q1.org, f: 'n0', note: 'Excludes Classic Vacations (consolidated from Oct-2025)' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross profit (₹ cr)', a: act.gp, e: est.gp, c: null, y: ly.gp, q: q1.gp, f: 'n0' },
    { k: 'Adjusted EBITDA (₹ cr)', a: act.adj, e: est.adj, c: null, y: ly.adj, q: q1.adj, f: 'n0', note: 'Before ESOP cost; Q2FY26 before ₹13.2 cr of acquisition costs' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Company definition: before FX loss and exceptional items' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'After ₹8.9 cr FX loss and ₹8.1 cr exceptional loss (GAM est.: neither)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's path: organic airlines and hotels at FY27E growth (12% / 21% on Q2FY26), take rates and GP margins; Classic Vacations the residual of FY27E after Q1 and an H2 at last year's level +8% (₹${n0(est.cvG)} cr GTV). EPS on ${r1(sh)} cr shares. No pre-results consensus was found on public sources.`,
  src: [SRC.letter, SRC.scr],
};
// Organic = without Classic Vacations (letter pp. 15-16); "hotels" includes ancillary and other products, as in our model.
const ops = {
  verticalsHead: 'GTV, gross profit and costs by business', geosHead: 'Source markets and buyers', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Airlines GTV, organic', g(3698.9, 3478.9), g(3698.9, 3236.1)],
    ['Hotels + ancillary GTV, organic', g(7191.5, 6439.5), g(7191.5, 5664.9)],
    ['Classic Vacations GTV, net', g(805.0, 1235.9), null],
    ['Airlines gross profit, organic', g(35.8, 41.2), g(35.8, 37.3)],
    ['Hotels + ancillary + others GP, organic', g(405.2, 343.9), g(405.2, 326.1)],
    ['Classic Vacations gross profit', g(120.2, 167.3), null],
    ['SG&A before ESOP, organic', g(299.5, 279.1), g(299.5, 259.4)],
    ['Adjusted EBITDA, organic', g(141.4, 106.0), g(141.4, 104.0)],
  ],
  geos: [
    ['India GTV (air and hotels)', g(4072.2, 3999.8), g(4072.2, 3567.5)],
    ['International GTV, organic', g(6818.2, 5918.6), g(6818.2, 5333.6)],
    ['Europe hotels + ancillary GTV', null, 36],
    ['Asia Pacific hotels + ancillary GTV', null, 33],
    ['Middle East & Africa GTV, constant currency', null, 10],
    ['Latin America hotels + ancillary GTV', null, 9],
    ['Monthly transacting buyers, international organic', g(14449, 13218), g(14449, 12308)],
    ['Monthly transacting buyers, India', g(17963, 18322), g(17963, 18354)],
  ],
  kpis: [
    ['Airlines take rate / GP, organic (% of GTV)', '2.0 / 0.97', '2.2 / 1.18', 'Q2FY26 2.4 / 1.15: lower airline incentives and refund income; CFO sees GP at 1-1.2%'],
    ['Hotels + ancillary GP, organic (% of GTV)', '5.5', '5.2', 'Q2FY26 5.6%: Middle East price cuts easing; CFO hopes to hold Q2 levels'],
    ['Classic Vacations GTV, check-in basis (₹ cr)', '874', '1,300', 'Seasonal low; TBO supplied 8% of it (~5% in Q1), eliminated on consolidation'],
    ['Classic Vacations adj. EBITDA (% of GTV)', '1.3', '3.4', 'Trailing 12 months 2.5% (2.4% assumed at acquisition); ~20 sales hires'],
    ['Organic adj. EBITDA (% of gross profit)', r1(141.4 / 440.9 * 100).toFixed(1), r1(106.0 / 385.1 * 100).toFixed(1), 'Q2FY26 28.6%: SG&A +15% (+8.6% CC) vs GP +21%'],
    ['FX loss (₹ cr)', '8.9', '5.5', 'Q2FY26: ₹0.45 cr gain. Hedging premium, conversion cost and revaluation of the unhedged ~25%'],
    ['Exceptional loss (₹ cr)', '8.1', '–', 'Suspected employee collusion at the UAE subsidiary (found after quarter-end); insurance claim filed'],
    ['Cash and liquid investments (₹ cr)', '2,060', '', 'At 30-Sep-2026, after working-capital release; US$10 mn of the term loan prepaid (US$60 mn left)'],
    ['Enforcement Directorate (FEMA) penalty (₹ cr)', '22.2', '', 'Order of 16-Oct-2026 (plus ₹2.5 cr on each joint MD); not provided, appeal planned'],
  ],
  src: [SRC.letter, SRC.call],
};

const quotes = [
  ['Gaurav Bhatnagar, Co-founder and Joint MD', 'The 16% growth in GTV led to a 27% growth in adjusted EBITDA.'],
  ['Gaurav Bhatnagar, on demand in October', 'There is definitely pressure on demand, and this has actually elevated in October.'],
  ['Gaurav Bhatnagar, on Q3 (year on year)', 'I am keeping fingers crossed for constant currency growth.'],
  ['Gaurav Bhatnagar, on Q3 growth', 'Deliver some top-line and bottom-line growth ... it feels like a stretch target.'],
  ['Gaurav Bhatnagar, on Classic Vacations and group growth', 'Just mathematically, yes ... it pulls the average down a little bit.'],
  ['Vikas Jain, CFO, on airline gross profit', 'GP generally should remain between the range of 1% to 1.2%.'],
  ['Vikas Jain, CFO, on hotel gross margins', 'We hope to continue with the similar kind of margins ... achieved in Q2.'],
  ['Vikas Jain, CFO, on the FX loss', 'Because we are obviously now doing hedging, the cost line item would remain.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen model), new = this build. EPS on model shares.
const NA = M.research.assumptions, NS = k => NA.segments.find(s => s.key === k);
const bpv = a => a.map(v => Math.round(v * 100)); // GP/GTV in bp: the page prints drivers to one decimal
const gpSum = S => ['air', 'hot', 'cv'].map(k => S[k].adjEbitda).reduce((a, b) => a.map((v, i) => v + b[i]));
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Gross profit (₹ cr)', old: gpSum(ZF.seg), neu: gpSum(F.seg), f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Hotels GTV growth, organic (%)', IA('hot').growth, NS('hot').growth],
    ['Hotels gross profit (bp of GTV)', bpv(IA('hot').marginPct), bpv(NS('hot').marginPct)],
    ['Airlines GTV growth, organic (%)', IA('air').growth, NS('air').growth],
    ['Airlines gross profit (bp of GTV)', bpv(IA('air').marginPct), bpv(NS('air').marginPct)],
    ['Classic Vacations GTV growth (%)', IA('cv').growth, NS('cv').growth],
    ['Classic Vacations gross profit (bp of GTV)', bpv(IA('cv').marginPct), bpv(NS('cv').marginPct)],
    ['SG&A before ESOP (₹ cr)', ZA.unallocated, NA.unallocated],
    ['Other income, net of FX costs (₹ cr)', ZF.otherIncome, F.otherIncome],
    ['Finance costs (₹ cr)', ZF.interest, F.interest],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
// Actual NSE close on 4-Nov-2026 (Screener daily series). The engine's price for the date is its weekly point of 30-Oct (₹1,532.20).
const PRICE = 1526.3;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - PRICE) > 0.005) console.warn(`engine price ${M.price.last} on ${M.price.lastDate} differs from the ${DATE} close ${PRICE}`);
const UP = (V.tp / PRICE - 1) * 100;
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const chg = ne.map((v, i) => (v / oe[i] - 1) * 100), cut = `${Math.round(-Math.max(...chg))}-${Math.round(-Math.min(...chg))}%`;
const h2 = (F.ebitda[0] - 288.1) / (107.2 + 105.3) * 100 - 100; // H2FY27E EBITDA vs H2FY26 (Q3 ₹107.2 cr + Q4 ₹105.3 cr)
const out = {
  symbol: 'TBOTEK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', callDate: '2026-11-03', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Operating leverage arrives in Q2, but management warns of a tough Q3. EPS cut ${cut}, HOLD retained`,
  verdict: '',
  takeaways: [
    `GTV ₹${n0(act.gtv)} cr (+31% YoY; organic ₹${n0(act.org)} cr, +22%, +16% in constant currency) was ${g(act.gtv, est.gtv)}% above our path; revenue ₹${n0(act.rev)} cr was in line and gross profit ₹${n0(act.gp)} cr (+54%; organic +21%) ${g(act.gp, est.gp)}% above, as the organic hotel GP margin recovered to 5.5% of GTV (5.2% in Q1). Middle East hotels grew 10% in constant currency; Europe +36%, APAC +33%.`,
    `Operating leverage is now visible: organic SG&A rose 15% (8.6% in constant currency) against gross profit +21%, so organic adjusted EBITDA rose 36% to ₹141 cr (32% of gross profit vs 29% a year ago). Group adjusted EBITDA ₹${n0(act.adj)} cr was ${g(act.adj, est.adj)}% above our ₹${n0(est.adj)} cr. An ₹8.9 cr FX loss and an ₹8.1 cr exceptional loss (employee collusion at the UAE subsidiary) left PAT at ₹${n0(act.pat)} cr (+13% YoY), ${g(act.pat, est.pat)}% above us (~₹84 cr before the exceptional item).`,
    'Weak spots: the airline take rate fell to 2.0% (2.4% a year ago) and airline GP to 0.97% of GTV; Classic Vacations hit its seasonal low (adjusted EBITDA 1.3% of GTV) and management expects it to pull group growth down. An Enforcement Directorate FEMA penalty of ₹22.2 cr (plus ₹2.5 cr on each joint MD) is not provided; TBO will appeal.',
    `What changed is the outlook: October demand fell (attacks on Saudi airports, riots in European cities, cancellations), and management called year-on-year growth in Q3 "a stretch target". We cut H2 hotel growth to ~11% (FY27E 19%, was 21%) and airline GP to 1.05-1.1% of GTV, raise SG&A, ESOP and finance costs, and now deduct recurring FX and hedging costs. FY27-29E EPS falls ${cut}; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on an unchanged 32x Sep-28E P/E.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s HOLD rested on two things: the 2025 sales-force investment would turn into operating leverage, and the Middle East shock would fade. Q2 delivered the first (organic adjusted EBITDA 32% of gross profit, from 27.5% in Q1 and 23.5% in Q4FY26; SG&A growth below gross-profit growth for a second quarter) and an early sign of the second (Middle East +10% in constant currency). But the call was the most cautious since listing: October was "very volatile", Saudi inbound and outbound were "very badly hit", riots spread across European leisure cities, and cancellations reverse revenue already booked. The stock fell 4.3% on 4-Nov, the day after the call.',
    `Our H2 now assumes hotel + ancillary GTV ~+11% YoY (Q3 ~+8%: little constant-currency growth plus 6-7 points of rupee; Q4 ~+15% against a war-hit March), airlines ~+10% and Classic Vacations +3%. Hotel GP margin goes to 5.55% of GTV (was 5.45%) on the Q2 recovery and the CFO's guidance, airlines to 1.05% (was 1.2%). SG&A before ESOP is ₹${n0(NA.unallocated[0])} cr (was ₹${n0(ZA.unallocated[0])} cr) after the merit cycle and the weaker rupee. FY27E EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr) leaves H2 ${h2 >= 0 ? 'up' : 'down'} ${Math.abs(Math.round(h2))}% YoY, just short of management's stretch target; FY28-29E ₹${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr (was ₹${n0(old.ebitda[1])} / ${n0(old.ebitda[2])} cr).`,
    `Below EBITDA we now deduct FX and hedging costs (₹14.4 cr in H1; the CFO says the cost line "would remain"): ~₹20 cr in FY27E and ₹12-13 cr a year after, inside other income. Finance costs rise to ₹${n0(F.interest[0])} cr in FY27E (was ₹${n0(ZF.interest[0])} cr) as credit lines replaced prepaid cards. FY28-29E hotel growth (18% / 17%) is unchanged but starts from a lower base; we add no rebound. EPS: FY27E ₹${r1(ne[0])} (was ₹${r1(oe[0])}), FY28E ₹${r1(ne[1])} (₹${r1(oe[1])}), FY29E ₹${r1(ne[2])} (₹${r1(oe[2])}). FY27E excludes the ₹8.1 cr exceptional loss and any ED penalty.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (32x P/E on Sep-28E EPS: TBO's own one-year-forward P/E median over the year to 30-Sep-2026, as a recent listing, times the travel and internet peers' move over the same window): five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(UP)}% above the 4-Nov-2026 close of ₹${PRICE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}. The cross-checks stay above the P/E value, as at initiation. The stock rose 4.0% on 2-Nov before the results (filed after the close), was flat on 3-Nov and fell 4.3% on 4-Nov after the call; it was ₹${prev.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })} at our initiation. Under the house rule (BUY ≥ +15%, SELL < −5%): ${rating}.`,
    scen: [['Bear', SC.bear.tp, '27.5x: Gulf and Europe disruption runs through FY28; hotel growth mid-teens in rupees; GP margin ~5.45%'], ['Base', V.tp, '32x Sep-28E'], ['Bull', SC.bull.tp, '35.5x: travel normalises by the FY28 summer; hotel GP margin ~5.7%; Classic Vacations synergies start']],
  },
  risks: [
    'Upside risk to HOLD: travel "rebounds within hours and days" of good news (management); a quick Gulf and Europe recovery would lift FY28E growth above our 18% from a weak H2 base.',
    'Q3 and Q4: more cancellations and reversals of booked revenue; a long Saudi/Gulf disruption hurts the transit carriers and the Middle East (24% of FY26 hotel GTV).',
    'Classic Vacations: the new sales team takes longer to pay off; US luxury demand weakens; platform roll-out slips.',
    'Governance and legal: the ₹22.2 cr ED penalty (appeal) and the ₹8.1 cr employee-collusion loss (insurance claim pending) point to control gaps in a fast-growing, multi-country business.',
    'Structural: AI agents take simple bookings away from travel agents; OTAs push into B2B; a stronger rupee reverses the translation gain.',
  ],
  estimates,
  keyFinNote: 'EBITDA estimates on the company definition (before FX gains and losses); FX and hedging costs sit in other income.',
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the Q2FY27 results and shareholders\' letter filed after market hours on 2-Nov-2026, the earnings call held on the evening of 3-Nov-2026 (quoted from the call) and the 4-Nov closing price (Screener.in daily series). Classic Vacations figures are consolidated less organic. No pre-results consensus or post-results broker note was found on public sources.',
  sources: Object.values(SRC),
};
out.verdict = `A beat on operating profit (adjusted EBITDA ₹${n0(act.adj)} cr, ${g(act.adj, est.adj)}% above our path) but a warning on Q3. We cut FY27-29E EPS by ${cut} and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(PRICE)} that is ${r1(UP)}% upside: ${rating}.`;
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TBOTEK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%`);
console.log(`est GTV ${Math.round(est.gtv)} rev ${Math.round(est.rev)} GP ${Math.round(est.gp)} adjEBITDA ${Math.round(est.adj)} EBITDA ${Math.round(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)}; EPS chg ${chg.map(r1)}; H2 EBITDA ${r1(h2)}%`);
