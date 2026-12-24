// GILLETTE Q2FY27 results update (dated 16-Nov-2026, the trading day after the 13-Nov-2026 results).
// Gillette India's financial year is April-March since FY26 (it moved from July-June in Jan-2025), so Jul-Sep 2026 is
// Q2FY27, as the company labels it. Writes data/raw/GILLETTE/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/GILLETTE.json; old estimates from history.json (initiation).
// Usage: node src/model.js GILLETTE && node tools/authoring/GILLETTE.update-Q2FY27.js && node src/model.js GILLETTE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GILLETTE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GILLETTE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`GILLETTE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 16-Nov-2026). Gillette India held no earnings call for the quarter (it holds one investor
// call a year; the last was 16-Jun-2026), so management commentary is the press release.
const SRC = {
  res: { t: 'Gillette India, unaudited financial results for the quarter and half year ended 30-Sep-2026 (board meeting 13-Nov-2026, 12:22-12:42 IST), incl. segment results, balance sheet and cash flow; filed with BSE/NSE 13-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=93acb6fb-ae03-4592-9772-e50d7ea64f58.pdf' },
  pr: { t: 'Gillette India press release, "Gillette India Ltd. Announces Second quarter results", 13-Nov-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=2608f4fe-ea45-4bf4-9c8c-5e92d9aa06f5.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit) and daily closes (13-Nov ₹7,247, 16-Nov ₹7,087.5)', url: 'https://www.screener.in/company/GILLETTE/' },
};

// Q2FY27 actual (₹ cr, from the filing; EBITDA = revenue less expenses before depreciation and finance cost, Screener's basis).
const q = (rev, exp, fin, dep, oi, pbt, pat, eps, mat, ap, emp, oth, gr, oc, grR, ocR) => ({ rev, ebitda: rev - (exp - fin - dep), oi, pbt, pat, eps, mat, ap, emp, oth, gr, oc, grR, ocR, dep, fin });
const act = q(846.10, 640.80, 4.07, 17.99, 8.37, 213.67, 159.10, 48.83, 367.81, 108.21, 51.74, 90.98, 679.00, 167.10, 192.43, 17.48);
const q1 = q(783.02, 574.22, 1.02, 17.97, 5.22, 214.02, 159.45, 48.93, 293.34, 103.32, 61.17, 97.40, 628.65, 154.37, 173.45, 37.71);
const q2fy26 = q(810.81, 626.80, 4.07, 19.68, 8.71, 192.72, 143.65, 44.08, 343.95, 112.40, 53.26, 93.44, 665.93, 144.88, 162.38, 25.63);
// GAM's Q2 estimate = the path stated in the initiation (assumptions.businessLines, _marginWhy): segment growth applied to
// Q2FY26 (Grooming +9%, Oral Care +14%), EBITDA margin 29.5% (the FY27E level), and a quarter of FY27E depreciation
// (₹73.7 cr), other income (₹23.3 cr) and finance cost (₹12 cr); tax 25.6%; EPS on 3.2585 cr shares.
const est = { rev: q2fy26.gr * 1.09 + q2fy26.oc * 1.14 };
est.ebitda = est.rev * 0.295; est.pbt = est.ebitda - 73.72 / 4 + 23.33 / 4 - 12 / 4; est.pat = est.pbt * (1 - 0.256); est.eps = est.pat / 3.2585217;
const mg = o => o.ebitda / o.rev * 100, gm = o => (1 - o.mat / o.rev) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Grooming revenue (₹ cr)', a: act.gr, e: q2fy26.gr * 1.09, c: null, y: q2fy26.gr, q: q1.gr, f: 'n0' },
    { k: 'Oral Care revenue (₹ cr)', a: act.oc, e: q2fy26.oc * 1.14, c: null, y: q2fy26.oc, q: q1.oc, f: 'n0' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: null, y: gm(q2fy26), q: gm(q1), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2FY26 segment revenue grown at our FY27E rates (Grooming +9%, Oral Care +14%), EBITDA margin 29.5%, a quarter of FY27E depreciation, other income and finance cost, tax 25.6%. No consensus figure was found by the update date (Gillette has thin broker coverage and no results poll was located). Gross margin = revenue less materials, traded goods and inventory change. No exceptional items in any quarter shown.`,
  src: [SRC.res, SRC.scr],
};

const pct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page labels these two tables "Industry vertical" and "Geography" with QoQ / YoY columns (a TCS-specific layout);
  // here they hold segment revenue and segment results (QoQ % and YoY %).
  verticals: [
    [`Grooming revenue (₹${n0(act.gr)} cr, 80% of sales)`, pct(act.gr, q1.gr), pct(act.gr, q2fy26.gr)],
    [`Oral Care revenue (₹${n0(act.oc)} cr, 20%)`, pct(act.oc, q1.oc), pct(act.oc, q2fy26.oc)],
    [`Total revenue (₹${n0(act.rev)} cr)`, pct(act.rev, q1.rev), pct(act.rev, q2fy26.rev)],
    ['H1FY27 Grooming / Oral Care (YoY)', pct(act.gr + q1.gr, 1242.86), pct(act.oc + q1.oc, 274.67)],
  ],
  geos: [
    [`Grooming segment result (₹${n0(act.grR)} cr, margin ${r1(act.grR / act.gr * 100)}%)`, pct(act.grR, q1.grR), pct(act.grR, q2fy26.grR)],
    [`Oral Care segment result (₹${r1(act.ocR)} cr, margin ${r1(act.ocR / act.oc * 100)}%)`, pct(act.ocR, q1.ocR), pct(act.ocR, q2fy26.ocR)],
    [`EBITDA (₹${n0(act.ebitda)} cr)`, pct(act.ebitda, q1.ebitda), pct(act.ebitda, q2fy26.ebitda)],
    [`PAT (₹${n0(act.pat)} cr)`, pct(act.pat, q1.pat), pct(act.pat, q2fy26.pat)],
  ],
  kpis: [
    ['Gross margin (%)', r1(gm(act)).toString(), r1(gm(q1)).toString(), `Q2FY26 ${r1(gm(q2fy26))}%: "significant commodity headwinds"; traded-goods purchases ₹210 cr (Q1 ₹95 cr)`],
    ['EBITDA margin (%)', r1(mg(act)).toString(), r1(mg(q1)).toString(), `Q2FY26 ${r1(mg(q2fy26))}%; H1FY27 ${r1((act.ebitda + q1.ebitda) / (act.rev + q1.rev) * 100)}%`],
    ['Advertising & promotion (% of sales)', r1(act.ap / act.rev * 100).toString(), r1(q1.ap / q1.rev * 100).toString(), `Q2FY26 ${r1(q2fy26.ap / q2fy26.rev * 100)}%: A&P cut 4% YoY to protect margin`],
    ['Employee cost (% of sales)', r1(act.emp / act.rev * 100).toString(), r1(q1.emp / q1.rev * 100).toString(), `Q2FY26 ${r1(q2fy26.emp / q2fy26.rev * 100)}%`],
    ['Other expenses (% of sales)', r1(act.oth / act.rev * 100).toString(), r1(q1.oth / q1.rev * 100).toString(), `Q2FY26 ${r1(q2fy26.oth / q2fy26.rev * 100)}%; productivity programme`],
    ['Effective tax rate (%)', r1((act.pbt - act.pat) / act.pbt * 100).toString(), r1((q1.pbt - q1.pat) / q1.pbt * 100).toString(), ''],
    ['H1 cash from operations / capex (₹ cr)', '575 / 71', '354 / 43 (H1FY26)', 'Capex already above our full-year ₹55 cr'],
    ['Cash and equivalents (₹ cr)', '588', '267 (Mar-26)', 'Final dividend ₹196 cr paid in H1; no debt'],
  ],
  src: [SRC.res, SRC.pr],
};

const quotes = [
  ['Kumar Venkatasubramanian, Managing Director', 'Our consistent delivery of balanced growth quarter on quarter is a true reflection of the strength of our integrated growth strategy, and the exceptional execution of these strategies by our people.', 'pr'],
  ['Company statement', 'For the quarter, profitability was impacted by significant commodity headwinds. However, the Company has been able to leverage its robust productivity program to mitigate the headwinds and deliver profitable growth.', 'pr'],
  ['Company statement', 'The company\'s power Oral Care business delivered strong results, growing double digit, driven by superior execution of strategies and the launch of Oral B iO2.', 'pr'],
  ['Company statement', 'The first half of FY 2026-27 has been defined by bold innovation across the vectors of superiority ... including the launch of Gillette Guard 3in1 and Gillette AIO Trimmer series.', 'pr'],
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
    ['Grooming revenue growth (%)', [9, 9, 8.5], [6.1, 8.5, 8]],
    ['Oral Care revenue growth (%)', [14, 11, 10], [15, 11, 10]],
    ['EBITDA margin (%)', [29.5, 30, 30.3], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Capex (₹ cr)', [55, 60, 65], F.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsCut = F.years.slice(0, 2).map((_, i) => Math.round((1 - ne[i] / oe[i]) * 100));
const out = {
  symbol: 'GILLETTE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Grooming stalls and commodities bite: a 13% miss. Estimates cut ~5%, HOLD retained',
  verdict: `A clear miss: revenue 5% and PAT 13% below our path. We cut FY27-28E EPS by ${epsCut[0]}% / ${epsCut[1]}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} our target: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +4.4% YoY (our path +9.9%). Grooming, 80% of sales, grew only +2.0% (Q1 +9.0%); Oral Care +15.3% on power toothbrushes (Oral-B iO2). H1 revenue +7.4%.`,
    `EBITDA margin ${r1(mg(act))}% (our 29.5%, Q1 29.1%): gross margin fell 600 bp QoQ to ${r1(gm(act))}% on "significant commodity headwinds", partly offset by lower A&P (12.8% of sales) and staff cost. Oral Care segment margin halved to 10.5%; Grooming's rose to 28.3%.`,
    `PAT ₹${n0(act.pat)} cr, +10.8% YoY but 13% below our ₹${n0(est.pat)} cr. No call, no guidance; H1 capex ₹71 cr is already above our full-year ₹55 cr. The stock fell 3.0% on results day and 2.2% on 16-Nov.`,
    'What changed: we lower Grooming growth to 6.1% for FY27E (was 9%) and the EBITDA margin by 50-80 bp a year; the 29x Sep-28E P/E is unchanged. Target ₹6,970 (was ₹7,340); HOLD.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was steady high-single-digit grooming growth with margins holding near FY26\'s 30.5%. Q2 tests both. Grooming growth of 2% compares with +9.0% in Q1 and +6.7% in FY26, and the company gives no reason; with Q1 at +9%, H1 is +5.2%, below the 8% offtake and 12% category growth management described in June. Oral Care is the bright spot (+17% in H1), but it is 20% of sales and its margin halved in the quarter as more product was bought in (traded goods up to ₹210 cr from ₹95 cr in Q1) and the iO2 launch was supported.',
    'Margins: input inflation (crude-linked resins, flagged by the CFO in June) has now reached the P&L. Gross margin of 56.5% is 600 bp below Q1; management offset part of it with productivity and lower A&P, which is not repeatable every quarter. We now assume H2 at ~29.5% EBITDA margin (H2FY26: 33.2%), giving 28.7% for FY27E (was 29.5%), 29.5% for FY28E and 29.8% for FY29E (were 30.0% / 30.3%).',
    'Net effect: FY27E revenue ₹3,339 cr (was ₹3,407 cr), EPS ₹204 (was ₹215); FY28E EPS ₹229 (was ₹241). Cash is ample (₹588 cr at Sep-26, no debt), so the payout and the dividend case are intact; capex is running ahead of our numbers (FY27E raised to ₹110 cr). We see no change in the multiple evidence from one quarter and keep 29x.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27 + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (29x Sep-28E EPS: Gillette's five-year median forward P/E of 39.9x times the FMCG sector's de-rating factor, set at initiation). Only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% vs the 16-Nov-2026 close of ₹${n0(M.price.last)}: inside the HOLD band (−5% to +15%). The stock has fallen from ₹7,470 on 12-Nov.`,
    scen: [['Bear', SC.bear.tp, '26.5x; growth ~6%, gross margin back toward 60% of FY24, A&P at ~15%: EBITDA margin ~27%'], ['Base', V.tp, '29x Sep-28E EPS'], ['Bull', SC.bull.tp, '33.5x; Guard 3-in-1, trimmers and power brushes keep growth near 12%, resins ease, margin 31-32%']],
  },
  risks: [
    'Grooming growth stays low: beards and trimmers cut shaving frequency; D2C brands gain share; the Q2 slowdown is not explained.',
    'Commodities: crude-linked resins and steel stay high or the rupee weakens (imported components and traded goods).',
    'Upside risk: price increases or a faster fall in input costs restore the 30%+ margin; another special dividend from the ₹588 cr cash pile.',
    'Parent decisions: royalty, sourcing and capacity choices by P&G.',
    'Thin trading and broker coverage can amplify price moves on small news.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results filing (with segment results, balance sheet and cash flow) and press release, and the 16-Nov close (Screener.in). Gillette held no earnings call for the quarter. No broker consensus was located.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GILLETTE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(1)} vs act ${act.rev} / ${act.pat}; EBITDA ${act.ebitda.toFixed(1)} (${mg(act).toFixed(2)}%)`);
