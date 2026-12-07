// Tata Motors Ltd (TMCV) report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, competition, segments, Iveco, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in TMCV.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./TMCV.ctx');
const { F, V, C, SQ, n0, n1, price, mvv, EVS, MULT, secEv, rating, postQ1, medTp, ebSep, TC_UPLIFT, shares } = X;
const P2 = require('./TMCV.part2'), P3 = require('./TMCV.part3'), P4 = require('./TMCV.part4'), P5 = require('./TMCV.part5'), P6 = require('./TMCV.part6');
const VS = C.profile.vahanShare, DC = C.profile.domesticByCategory;

const cover = {
  headline: 'India\'s truck leader at a fair price: a good cycle is in the numbers, and Iveco is next',
  lead: `Tata Motors Ltd is the commercial-vehicle business demerged from the old Tata Motors on 1-Oct-2025 and listed on 12-Nov-2025: India's largest maker of trucks, buses and small commercial vehicles (35.7% of the domestic CV market, 55% of heavy trucks in FY26), with a 12-13% EBITDA margin, net cash of ₹7.1K cr and returns on capital above 60%. Volumes rose 26% in Q1FY27; commodities took margin to 11.7%. The street values it as a **sum of the parts: the standalone business on 12-14x FY28E EV/EBITDA, plus the Tata Capital stake and net cash**; most brokers give Iveco (a €3.8 bn tender offer open on 30-Sep-2026) nothing. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, in line with the street. The house rule gives **${MULT.base}x Sep-28E EBITDA** for the operations, and the SOTP gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: P/E ₹${n0(mvv('pe').value)}, DCF ₹${n0(mvv('dcf').value)}. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A great franchise near the top of its cycle', p: `Share is back up (36.8% in Q1FY27; HCV 56.3%), margins rose from ~10.7% (FY24 pro forma) to 12.9%, and free cash flow was ₹9.2K cr in FY26. But volumes are cyclical: H2FY27 laps the GST-cut surge, Indonesia's 70,000-unit order ends in FY28, and we model only +6% and +2% volume in FY28-29E.` },
    { h: 'Costs are the near-term swing factor', p: 'Steel, aluminium and copper cost 340bp of margin in Q1FY27; price rises (~2% in April, 2.5% in July) and operating leverage recovered most of it. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Screener basis), close to the street.' },
    { h: 'Iveco: a big bet we do not pay for', p: 'At €14.1 a share (~€3.8 bn), funded by a bridge loan the company guarantees, a planned ~€1 bn equity raise and the Tata Capital stake, Iveco would triple revenue at roughly half the EBIT margin (CFO: ~6% vs ~9%). The tender was open on 30-Sep-2026 (closing expected early November). We value it at cost (zero value created) and show the street\'s range as sensitivity.' },
    { h: 'Valuation: fair after the de-rating', p: `TMCV's operations have traded at a median ${n1(EVS.med)}x one-year-forward EV/EBITDA since listing (${n1(X.evNow)}x on ${X.ASOF_TXT}); auto peers trade ${Math.abs(secEv).toFixed(1)}% below their own medians over the same window. That gives ${MULT.base}x, below the street's 12-14x: the street median target (₹${n0(medTp)}) assumes multiples we would need a stronger cycle to pay.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (short, re-presented history)', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Cycle position', v: 'AMBER' },
    { k: 'Capital allocation (Iveco)', v: 'AMBER' },
  ],
  catalysts: [
    'Iveco tender offer: acceptance period to 26-Oct-2026, payment 30-Oct-2026 and reopening in early November (unless extended); the take-out level, the final financing mix and the equity raise (~€1 bn planned).',
    'Q2FY27 results (due by mid-November 2026): margins after the July price rise; whether Q2 volume grew double digits as guided.',
    'Monthly CV sales from October: H2FY27 laps the post-GST-cut surge of H2FY26.',
    'Indonesia order ramp (70,000 units over FY27-28) and the Middle East export recovery.',
    'Merger of TMF Holdings into the company and any sale of the Tata Capital stake to fund Iveco.',
  ],
};

const cats = ['HCV', 'ILMCV', 'SCVPU', 'CVP'], catName = { HCV: 'HCV', ILMCV: 'ILMCV', SCVPU: 'SCV & pickups', CVP: 'CV passenger' };
const qU = SQ.filter(x => x.units), ncQ = C.netCashStandalone.quarters;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Domestic wholesales +11.6% in FY26, led by trucks', unit: 'Domestic wholesales (\'000)', x: ['FY25', 'FY26'], series: cats.map(c => ({ name: catName[c], values: ['FY25', 'FY26'].map(y => Math.round(DC[y][c] / 100) / 10), fmt: 'n1' })), source: 'AR FY26 MD&A' },
      { type: 'column', title: 'VAHAN share: heavy trucks up, small CVs down', unit: 'Share of domestic registrations (%)', x: ['HCV', 'ILMCV', 'SCV & PU', 'CV passenger', 'Total'], series: ['FY25', 'FY26'].map(y => ({ name: y, values: ['HCV', 'ILMCV', 'SCVPU', 'CVP', 'total'].map(c => VS[y][c]), fmt: 'pct' })), labels: 'all', source: 'AR FY26 MD&A (VAHAN; Q1FY27 HCV 56.3%, total 36.8% on a restated basis)' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly wholesales: Q4FY26 a record 132k; Q1FY27 +26% YoY', unit: 'Wholesales incl. exports (\'000)', x: qU.map(x => x.q), series: [{ name: 'Wholesales', values: qU.map(x => Math.round(x.units / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'line', title: 'Quarterly EBITDA margin: 13.5% peak, 11.3% after the commodity hit', unit: 'EBITDA margin (%, Screener basis)', x: SQ.map(x => x.q), series: [{ name: 'EBITDA margin', values: SQ.map(x => x.marginPct), fmt: 'pct' }], labels: 'all', min: 8, max: 15, lines: [{ v: 10, text: 'Double-digit floor (management)', color: '#b4232a' }], source: 'Screener.in standalone' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[2])} by FY29E (FY26 after exceptional items)`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Company, Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Standalone net cash rebuilt to ₹7.1K cr', unit: 'Net cash, company definition (₹ crore)', x: ncQ.map(x => x[0]), series: [{ name: 'Net cash', values: ncQ.map(x => x[1]), fmt: 'num' }], labels: 'all', source: 'Investor presentations and calls; AR FY26' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA (operations): ${n1(X.evNow)}x now vs ${n1(EVS.med)}x median since listing`, unit: 'EV of operations ÷ next full-year EBITDA (x)', x: X.own.map(x => x.d), series: [{ name: 'Forward EV/EBITDA', values: X.own.map(x => x.ev), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'NSE prices via Screener.in; company net cash; Tata Capital at market; GAM EBITDA estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...postQ1.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...postQ1.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 12-13 Aug-2026 (median ₹${n0(medTp)}), GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P2.competition, P3.segments, P3.iveco, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
