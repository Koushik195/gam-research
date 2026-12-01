// Adani Total Gas report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, CNG, PNG, gas sourcing and margins, JV and new businesses, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in ATGL.ctx.js; forecast
// and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ATGL.ctx');
const { C, SG, F, n0, n1, pc, price, mv, MULT, FM, peMove, epsSep, rating, postMed, SENS, at, fwdWeekly, fwdNow, perScm, perScmQ, AS } = X;
const P2 = require('./ATGL.part2'), P3 = require('./ATGL.part3'), P4 = require('./ATGL.part4'), P5 = require('./ATGL.part5'), P6 = require('./ATGL.part6');
const A5 = SG.annual;

const cover = {
  headline: 'Growing gas volumes, shrinking unit margins, and a valuation only its own history can support',
  lead: `Adani Total Gas sells CNG and piped gas in 34 licensed areas (53 with its Indian Oil JV). Volumes grow 12-14% a year, but EBITDA per scm has fallen from ₹12.8 (FY24) to ₹8.9 (Q1FY27) as cheap Government-allocated gas is cut, and EPS has been ~₹6 for three years. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E, below management's FY27 EBITDA guidance. No broker has current coverage; city gas peers are valued on forward P/E. The house rule (own forward P/E median since Apr-2021 of ${n1(FM.median)}x, moved by the gas peers' ${pc(peMove)}) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} on our rule.** That history includes the 2021-23 bubble (500x+); on the post-2023 window the same method gives ₹${n0(at(SENS.post))}, and the DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume growth is real', p: `Gas sales rose from ${A5[0].volume} MMSCM (FY22) to ${n0(A5[4].volume)} MMSCM (FY26) and +13% in Q1FY27 (CNG +18%). 707 CNG stations, 11.4 lakh homes and 16,000 inch-km of steel pipe give a long runway; the IOAGPL JV grew 26% in FY26.` },
    { h: 'Profit is not following', p: `EBITDA per scm fell to ₹${n1(perScm[4].v)} in FY26 and ₹${n1(perScmQ[perScmQ.length - 1].v)} in Q1FY27 (APM cuts, spot LNG during the West Asia crisis, the gas pool withdrawn). Q1 EBITDA −8%, profit −14%. We assume ₹${AS.build.ebitdaPerScm.join(' / ₹')} for FY27-29E: a partial recovery, not a return to FY24.` },
    { h: 'Governance overhangs are mostly resolved', p: 'SEBI dismissed the Hindenburg-linked allegations (18-Sep-2025); the US court dismissed the criminal case against the chairman with prejudice and approved the $18 mn SEC settlement (Aug-2026). Still open: TotalEnergies\' Nov-2024 pause on new funding, a new CEO and CFO, thin disclosure and no sell-side coverage.' },
    { h: 'The valuation is the question', p: `At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x FY28E EPS, against 11-15x forward for IGL and MGL and a 14% ROE. Our rule-based target needs the market to pay ${MULT.base}x again; the post-2023 median is ${n1(postMed)}x. We show every alternative and leave the reader to weigh them.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): EBITDA per scm after the gas pool was withdrawn.',
    'Any restoration of the CGD gas pool, or a change in APM allocation for CNG.',
    'LNG prices as West Asia supply normalises; term contracts replacing spot purchases.',
    'IOAGPL CCD repayments (first tranche in FY27) and the JV\'s profit trajectory.',
    'TotalEnergies\' stance on new investment after the Aug-2026 US settlement; any broker initiations.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Gas volume: ${A5[0].volume} MMSCM in FY22, ~${n0(X.bld[2].vol)} in FY29E`, unit: 'Gas sales (MMSCM)', x: [...A5.map(a => a.fy), ...F.years], series: [{ name: 'Volume', values: [...A5.map(a => Math.round(a.volume)), ...X.bld.map(r => Math.round(r.vol))], fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per scm: falling since FY24', unit: 'EBITDA ÷ volume (₹ per scm)', x: [...perScm.map(x => x.fy), ...F.years], series: [{ name: '₹/scm', values: [...perScm.map(x => Math.round(x.v * 10) / 10), ...AS.build.ebitdaPerScm], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA per scm: ₹8.9 in Q1FY27', unit: '₹ per scm', x: perScmQ.map(x => x.q), series: [{ name: '₹/scm', values: perScmQ.map(x => Math.round(x.v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company releases (some quarters derived)' },
      { type: 'column', title: 'EPS: ~₹6 for three years, then a recovery', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'The share price: ₹3,919 in Jan-2023, ₹594 on 30-Sep-2026', unit: 'Share price (₹)', x: X.S.charts.price.Price.filter(([d]) => d >= '2021-01-01' && d <= X.ASOF).map(x => x[0]), series: [{ name: 'Price', values: X.S.charts.price.Price.filter(([d]) => d >= '2021-01-01' && d <= X.ASOF).map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly closes' },
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x FY28E now; median since 2021 ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Rule multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Trailing P/E at 30-Sep-2026: ATGL vs gas peers', unit: 'P/E (x)', x: X.PEERS.filter(p => p.symbol !== 'GUJENERGY').map(p => X.shortName(p.symbol)), series: [{ name: 'P/E', values: X.PEERS.filter(p => p.symbol !== 'GUJENERGY').map(p => p.pe), fmt: 'x' }], labels: 'all', highlight: 'Adani Total Gas', source: 'Screener.in; NSE close 30-Sep-2026' },
      { type: 'hbar', title: 'What the stock is worth depends on the yardstick', unit: '₹ per share', x: ['Rule target (P/E)', 'Post-2023 P/E window', 'Peers\' 15x', 'DCF', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), at(SENS.post), at(15), Math.round(mv('dcf').value), price], fmt: 'inr' }], labels: 'all', highlight: 'Rule target (P/E)', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cng, P3.png, P3.margins, P3.newbiz, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
