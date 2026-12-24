// Alembic Pharmaceuticals report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, India, US, ex-US & API, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in APLLTD.ctx.js. Forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./APLLTD.ctx');
const { V, n0, n1, pc, SQ, QL, Q1, FY26, price, mv, MULT, epsU, epsSep, HB, SECTOR, rating, ST, YRS, derate, PEER_SET, shortName, shortDate, peFy28, peTtm, epsRep, sBase, CONS, BL, medTp, atOurs, SENS, val, troughRows } = X;
const P2 = require('./APLLTD.part2'), P3 = require('./APLLTD.part3'), P4 = require('./APLLTD.part4'), P5 = require('./APLLTD.part5'), P5b = require('./APLLTD.part5b'), P6 = require('./APLLTD.part6');
const under = P5.under, mixOf = v => Math.round(v / FY26.revenue * 100);

const cover = {
  headline: `A generics exporter whose new plants are finally earning: the house rule gives {{dcf.tp|inr}} on Alembic's own history, far above the street; the value we would underwrite is ~₹${n0(under)}, still a BUY`,
  lead: `Alembic sells branded generics in India (${mixOf(FY26.india)}% of FY26 sales, including a fast-growing animal-health franchise), US generics (${mixOf(FY26.us)}%), ex-US generics (${mixOf(FY26.exUs)}%) and API (${mixOf(FY26.api)}%). Q1FY27 revenue rose 26% to ₹${n0(Q1.revenue)} cr on a US limited-competition launch (Bosutinib) and a weak rupee; EBITDA margin was ${Q1.ebitdaMarginPct}%. We forecast EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])} for FY27-29E, below consensus (FY28E ₹${CONS.FY28E}). Both brokers that disclose a method use **P/E**, and so do we: **${MULT.base}x Sep-28E EPS (₹${n1(epsSep)})**, Alembic's ${n1(HB.med)}x median forward P/E since Apr-2021 (FY23 trough out) lifted ${SECTOR}% for the pharma sector's re-rating, gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. That is above every broker (₹836-1,078, median ₹${n0(medTp)}); the history was set on depressed EPS, so **the value we would underwrite is ~₹${n0(under)}** (${MULT.bear}x, the bear multiple, on our base EPS; ${pc((under / price - 1) * 100)}). Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The investment phase is ending', p: `The US plants built since ~2015 (oncology, injectables, ophthalmics, dermatology) are filling: ${Q1.anda.approved} ANDA approvals (${Q1.anda.launched} launched), R&D down to ${Q1.rndPct}% of sales in Q1FY27 from ${n1(FY26.rndPct)}% in FY26. Operating leverage is visible: Q1 revenue +26%, EBITDA +18% despite a ~5pp gross-margin fall.` },
    { h: 'But FY27 leans on one US launch and the rupee', p: `US sales +49% in Q1FY27 (+${Q1.usCcGrowthPct}% in constant currency; ~+${Q1.usExBosutinibGrowthPct}% ex-Bosutinib). Bosutinib's limited competition ends in Nov-2026; we model US +${BL.growth.us[0]}% in FY27E and only +${BL.growth.us[1]}% in FY28E. India human health grows below the market; animal health and specialty carry India.` },
    { h: 'Balance sheet and quality: AMBER', p: `Gross debt rose to ~₹${n0(Q1.grossDebt)} cr in Q1 as inventory and receivables climbed (working capital ~41% of sales); FY26 EPS was flattered by a ₹101 cr one-time tax credit; exceptional items in four of seven years; ₹237 cr of Pivya intangibles and milestone payments for an unproven US brand.` },
    { h: 'Valuation: cheap on its own history, not on the street\'s', p: `At ₹${n0(price)} Alembic trades at ${n1(peTtm)}x trailing and ${n1(peFy28)}x our FY28E EPS, ${n1(Math.abs(derate.APLLTD))}% below its own five-year median trailing P/E while pharma peers are ${SECTOR}% above. The brokers' 17-21x on our EPS gives ₹${n0(atOurs.mosl)}-${n0(atOurs.bob)}. We publish the rule's ${MULT.base}x; we would underwrite ${MULT.bear}x (~₹${n0(under)}); the own-move multiple (${SENS.own}x) gives ₹${n0(val(SENS.own))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Balance sheet', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the US run-rate with a full quarter of Bosutinib, gross margin, working capital and debt.',
    'US: Bosutinib competition from Nov-2026; pace of new launches from the ANDA backlog; Pivya ramp-up and milestone payments.',
    'India: growth of human health under the new sales leadership vs the IPM; animal health; NLEM price revisions.',
    'Margins: progress toward the ~20% EBITDA margin management has talked about; R&D staying near 9% of sales.',
    'Balance sheet: inventory and receivable days; gross debt after the Q1 rise; the FY27 dividend.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STREET_TP = ST.filter(s => s.tp);
const sortedPeers = [...PEER_SET].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(Q1.revenue)} cr in Q1FY27, +26%`, unit: 'Revenue (₹ crore), quarterly', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.consRev), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations; Screener.in' },
      { type: 'hbar', title: 'Four engines; India branded is the largest', unit: 'FY26 revenue by business (₹ crore)', x: ['India branded', 'US generics', 'Ex-US generics', 'API'], series: [{ name: 'FY26', values: [FY26.india, FY26.us, FY26.exUs, FY26.api].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'India branded', source: 'Q4FY26 presentation' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: stuck at 15-16%, Q4FY26 dip to 12%', unit: 'Quarterly EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
      { type: 'column', title: 'US sales: Bosutinib and the rupee lift Q1FY27', unit: 'US generics (₹ crore), quarterly', x: QL, series: [{ name: 'US', values: SQ.map(q => Math.round(q.us)), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS recovering from the FY23 trough; our numbers sit below the street', unit: 'EPS (₹); FY27-29E = GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(epsRep[y] * 10) / 10), fmt: 'n1' }], labels: 'all', highlight: 'FY23', source: `Screener.in; GAM (consensus FY27E ₹${CONS.FY27E}, FY28E ₹${CONS.FY28E}; FY23 ₹${n1(troughRows[0].eps)} is the trough year)` },
      { type: 'line', title: `Forward P/E: ${n1(peFy28)}x FY28E today vs a ${n1(HB.med)}x median`, unit: 'Price ÷ next full-year EPS (x), every fifth week', x: sBase.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBase.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM' },
    ] },
    { pair: [
      { type: 'hbar', title: `Pharma re-rated (+${SECTOR}%); Alembic did not (${pc(derate.APLLTD)})`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Alembic Pharma'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => Math.round(derate[s] * 10) / 10), Math.round(derate.APLLTD * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Alembic Pharma', source: 'Screener.in P/E series; asof-peers.js' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STREET_TP.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM underwrite (bear multiple)', 'GAM (base)'], series: [{ name: 'Target', values: [...STREET_TP.map(s => s.tp), under, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (4-5 Aug-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.india, P3.us, P3.exus, P3.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5b.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
