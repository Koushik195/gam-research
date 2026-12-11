// ACE report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, cranes,
// other segments, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in ACE.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./ACE.ctx');
const { F, V, A, BL, n0, n1, SA, SQ, QL, b, price, OWN, OWNB, OWNP, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd27, trailPe, fwdW, mv, byFY, Q1, FY26 } = X;
const P2 = require('./ACE.part2'), P3 = require('./ACE.part3'), P4 = require('./ACE.part4'), P5 = require('./ACE.part5'), P6 = require('./ACE.part6');
const peMult = MULT.base;
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const ix = l => A.labels.indexOf(l);

const cover = {
  headline: `Action Construction Equipment: India's crane leader at a cyclical-high multiple; ${rating} on the house rule, with a window flag`,
  lead: `ACE makes two of every three mobile cranes sold in India and most of its tower cranes, and earns a 15% EBITDA margin where rivals earn high single digits. An infrastructure up-cycle lifted EPS from ₹${n1(A.eps[ix('FY22')])} in FY22 to ₹${n1(A.eps[ix('FY25')])} in FY25; FY26 was flat (revenue −1%, crane-segment volumes −19% after emission-norm pre-buying), and Q1FY27 bounced (+20.5%). We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. Brokers value it on P/E of FY28E (25-32x). Applying **${peMult}x** (ACE's ${n1(OWN.med)}x one-year-forward P/E median since Apr-2021, adjusted ${sector5 >= 0 ? '+' : '−'}${Math.abs(sector5).toFixed(1)}% for the capital-goods peers' five-year move) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The window decides the call: the median mixes 10-16x in FY22-23, before the earnings jump showed, with 28-39x in FY25-26. Since Apr-2023 the target would be ₹${n0(altTp.postApr23)} and since Apr-2024 ₹${n0(altTp.postApr24)}; we publish on the house rule and flag it. Street median ₹${n0(medTp)}; DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise in pick-and-carry and tower cranes', p: `ACE claims 63%+ of Indian mobile cranes and ~60% of tower cranes. Chinese makers do not build the pick-and-carry format, and management says rivals' crane margins are ~8-9% against its ~18-19%. The crane, material-handling and construction-equipment segment (CMCE) earned ₹${n0(FY26.segResult.cmce)} cr on ₹${n0(FY26.segRev.cmce)} cr of revenue in FY26 (${n1(FY26.segResult.cmce / FY26.segRev.cmce * 100)}%); agri earned ₹${n1(FY26.segResult.agri)} cr on ₹${n0(FY26.segRev.agri)} cr.` },
    { h: 'But a cyclical one, and the margin is at its ceiling', p: `FY26 showed the cycle: CMCE volumes fell from 13,360 to 10,853 units after FY25 pre-buying. Management now says it will "maintain and sustain" a 15-16% operating margin, not expand it, while input costs rose 11-12% and prices ~10%. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}} and revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}.` },
    { h: 'A large treasury and new legs (defence, exports, KATO)', p: `Net cash was ~₹${n0(A.cash[b] + A.investments[b] - A.borrowings[b])} cr at Mar-2026, a third of it in alternative investment funds, and treasury income was ~20% of FY26 pre-tax profit. Defence (order book ~₹575 cr) and exports are to reach 10-12% of FY27 revenue; heavy cranes move into a 50:50 JV with Japan's KATO Works from FY27, with meaningful revenue from FY28.` },
    { h: `Valuation: ${rating} on the rule, with a window flag`, p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS. Its median forward P/E was ${n1(byFY(2022).med)}x in FY22, ${n1(byFY(2023).med)}x in FY23, ${n1(byFY(2024).med)}x in FY24, ${n1(byFY(2025).med)}x in FY25 and ${n1(byFY(2026).med)}x in FY26. The house rule keeps the low years in (EPS never was a loss or near zero, so the turnaround rule does not apply). Every broker has a Buy or Accumulate; the median target is ₹${n0(medTp)}, 2% above the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'FY27 revenue guidance, promised by end-September 2026 and not published by 30-Sep.',
    'Q2FY27 results (due by mid-November 2026): whether ~10% price rises hold volumes through the monsoon quarter.',
    'Defence: execution of the large order from August 2026 and a >₹100 cr repeat order expected; plant 9 ready around end-Q3FY27.',
    'KATO JV: upgraded heavy-crane models from Q4FY27; the economics of the transferred business.',
    'Anti-dumping duty on Chinese cranes (recommended Sep-2025, not notified); the tower-crane plant decision; any acquisition.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const YR = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const seg = k => [SA.find(a => a.fy === 'FY25')[k], ...['FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const fwdS = fwdW.filter(x => x[0] >= '2021-04-01');
const VQ = SQ.filter(q => q.volCmce);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat in FY26; FY27-29E +12-14% a year', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'stacked', title: 'Cranes, material handling and construction equipment are ~90% of revenue', unit: 'Revenue by segment (₹ crore); FY27-29E = GAM', x: YR, series: [['cmce', 'Cranes, MH & CE'], ['agri', 'Agri equipment'], ['others', 'Others (EPC)']].map(([key, name]) => ({ name, values: seg(key), fmt: 'num' })), labels: 'none', source: 'AR FY26 note 40; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Crane & equipment volumes: −19% in FY26, +17% in Q1FY27', unit: 'CMCE units sold per quarter (Q2FY26 derived)', x: VQ.map(q => q.q), series: [{ name: 'Units', values: VQ.map(q => q.volCmce), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'line', title: 'EBITDA margin by quarter: 14-17%, no step-up since FY25', unit: 'EBITDA margin (%, Screener)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 10, max: 18, source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹9 (FY22) → ₹35 (FY26); FY27-29E +${Math.round(X.epsCagr)}% a year`, unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (reported); GAM estimates' },
      { type: 'column', title: 'Other income from the treasury: ~20% of pre-tax profit', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 7-19x before FY24, 12-45x since; median since Apr-2021 ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdS.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2023: ${n1(OWNB.med)}x`, color: '#8a8a8a' }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; reported EPS, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'ICICI Direct (21-Sep-2026), FundsIndia (10-Aug-2026), PESB and Asit C. Mehta (22-Jul-2026)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cranes, P3.others, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
