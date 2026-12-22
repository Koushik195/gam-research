// Castrol India report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry & EVs, the
// bp-Stonepeak deal and open offer, competition, volume vs value, moat, H1CY26, earnings quality, ownership, governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in CASTROLIND.ctx.js. As of 30-Sep-2026.
const X = require('./CASTROLIND.ctx');
const { F, V, SA, SQ, n0, n1, pc1, price, MULT, HR, sAllWk, epsSep, rating, ST, peCY27, SET_FACTOR, ownDr, derate, USED, shortName, shortDate, divYield, offerAt, mv, ALT } = X;
const P2 = require('./CASTROLIND.part2'), P3 = require('./CASTROLIND.part3'), P3b = require('./CASTROLIND.part3b'), P4 = require('./CASTROLIND.part4'), P5 = require('./CASTROLIND.part5'), P5b = require('./CASTROLIND.part5b'), P6 = require('./CASTROLIND.part6');
const oDec = offerAt('2026-12-30'), o30 = offerAt('2026-09-30');

const cover = {
  headline: `A strong brand priced at the open-offer value: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}, below today's ₹${n0(price)}. ${rating}`,
  lead: `Castrol India is the country's leading branded lubricant marketer: ~252 million litres a year, ~160,000 outlets and 700,000 mechanics, ₹5,722 cr of CY25 revenue at a 23.6% EBITDA margin, no debt and a ~90% payout. Castrol Limited (UK) owns 51%; bp is selling 65% of the global Castrol business to Stonepeak, which triggered a mandatory open offer for 26% at ₹194.04 plus 10% a year (~₹${n0(o30)} at 30-Sep after dividends). Two price rises in H1CY26 lifted revenue 17% and EBITDA 25%, helped by cheap inventory that management says runs out in Q3. On our CY26-28E EPS of ₹${F.eps.map(n1).join(' / ')}, the house multiple rule (${MULT.base}x) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): the price is held up by the offer, not by fundamentals.`,
  arguments: [
    { h: 'Volume growth is real, and 2026 is a price year', p: `Volume grew 4% / 6% / 8% in CY23-25 (MOSL, company data) at flat realisation, then slowed to 7-8% in Q1CY26 and ">5%" in Q2 as two price rises lifted realisation ~17%. Rural, cars, synthetics and industrial grow fastest; EVs take ~1pp a year off growth by 2030 on our estimate. We model volume +${X.VB.volume.join('% / +')}% and revenue +${F.salesGrowth.map(n1).join('% / +')}% for CY26-28E.` },
    { h: 'The margin belongs to base oil and the rupee', p: `EBITDA margin was ~30% before 2020 and 23-24% since; the company's band is 21-24%. Q2CY26's 26.4% included inventory gains, and costs come through in Q3. We model ${F.ebitdaMargin.map(n1).join('% / ')}% (H2CY26 ~20.8%). Castrol prices to protect ₹50-57 of EBITDA per litre, but with a lag.` },
    { h: 'A cash machine with a new owner', p: `ROE 45-55%, capex ~₹100 cr a year, negative working capital and a ~${n1(divYield)}% dividend yield. bp's sale of Castrol to Stonepeak puts a financial owner in control from completion; the royalty (2.3% of revenue), payout and strategy could change, and leadership has already turned over three times in 20 months.` },
    { h: 'Valuation: the offer is a partial, temporary floor', p: `Castrol's own forward P/E median since 2021 is ${n1(HR.med)}x; with only two lubricant peers we widen to GAM's oil & gas set (${SET_FACTOR}%), giving ${MULT.base}x and {{dcf.tp|inr}} (unrounded ₹${n0(mv('pe').value)}). The FMCG set (${pc1(ALT.fmcg)}) would give ~₹${n0(X.val(X.SENS.fmcg))}; no factor ₹${n0(X.val(X.SENS.noFactor))}. The open offer pays ~₹${n0(oDec)} for ~half of a tendered holding, and the DCF (₹${n0(mv('dcf').value)}) is the most generous view. Street: Motilal Buy ₹230, IDBI Hold ₹209.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Completion of the bp-Stonepeak deal (bp: by end-2026), then the detailed public statement fixing the offer price and the tender period.',
    'Q3CY26 results (Jul-Sep, due by mid-November 2026): how far margin falls once low-cost inventory is used; any third price rise.',
    'Base oil, Brent and the rupee after the Middle East war; Group III supply.',
    'Volume growth vs the 1.5-2x-market guidance after the price rises; Gulf Oil\'s share gains.',
    'The new owner\'s first decisions: board, royalty, dividend policy, management.',
  ],
};

const sortedPeers = [...USED].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Volume: 204 → 166 → 252 million litres (CY19-25)', unit: 'Million litres (MOSL, company data)', x: SA.map(a => a.fy), series: [{ name: 'Volume', values: SA.map(a => a.volumeMnL), fmt: 'num' }], labels: 'all', source: 'Motilal Oswal (company data)' },
      { type: 'column', title: 'Revenue per litre: ₹227 (CY25) → ₹267 (Q2CY26)', unit: '₹ per litre (GAM)', x: SQ.map(q => q.q), series: [{ name: 'Revenue per litre', values: SQ.map(q => q.realisation), fmt: 'num' }], labels: 'all', highlight: 'Q2CY26', source: 'Screener.in; MOSL volumes; GAM' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 21.3% (Q1CY26) → 26.4% (Q2CY26); band 21-24%', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'Screener.in' },
      { type: 'line', title: 'EBITDA margin by year: ~30% before 2020, 23-24% since; {{F.ebitdaMargin.0|pct}} in CY26E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'CY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: 'Screener.in; GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peCY27)}x now (on CY27E) vs a ${n1(HR.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HR.med, text: `Median ${n1(HR.med)}x` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: `Oil & gas set ${SET_FACTOR}% vs five-year medians; Castrol ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Castrol India'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), ownDr], fmt: 'pct' }], labels: 'all', highlight: 'Castrol India', source: 'Screener.in; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'num' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes; GAM' },
      { type: 'hbar', title: 'Target, cross-checks, the open offer and scenarios', unit: '₹ per share', x: ['Bear case', 'GAM target (P/E)', 'EV/EBITDA', 'Offer value, 30-Sep', 'CMP', 'Offer value, end-2026', 'DCF', 'Bull case'], series: [{ name: '₹', values: [X.SC.bear.tp, V.tp, Math.round(mv('ev').value), Math.round(o30), Math.round(price), Math.round(oDec), Math.round(mv('dcf').value), X.SC.bull.tp], fmt: 'num' }], labels: 'all', highlight: 'GAM target (P/E)', source: 'GAM; PA formula (after ₹11.50 of dividends)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.deal, P3.competition, P3b.litre, P3b.moat, p.financials, p.margins, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5b.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _unused: { epsSep },
};
