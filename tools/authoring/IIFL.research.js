// IIFL Finance report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind, franchise, spread, asset quality, funding, entities and SOTP, capital, ROA tree, moat, Q1FY27 and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes).
// Shared inputs in IIFL.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
// As of 30-Sep-2026.
const X = require('./IIFL.ctx');
const { F, V, C, SG, n0, n1, n2, price, pbMult, bvSep28, PB21, fwdPb, fwdPbNow, trailPb, rating, ST, Q1, mv, sotpPs, sotpMult, MO } = X;
const P2 = require('./IIFL.part2'), P3 = require('./IIFL.part3'), P4 = require('./IIFL.part4'), P5 = require('./IIFL.part5'), P6 = require('./IIFL.part6');
const QL = SG.quarterly.at(-1);

const cover = {
  headline: 'Back from the RBI\'s penalty box, now a gold lender with a housing arm: the recovery is real, but parent capital and its record cap the multiple',
  lead: `IIFL Finance lends against gold, homes, small-business property and to microfinance groups through ${n0(Q1.branches)} branches. The RBI stopped its gold lending from Mar to Sep-2024 over lapses in assaying, LTV, cash handling and auctions; profit fell 71% in FY25. Since then the gold book has grown 2.8x to ₹${n0(QL.gold)} cr (half of AUM), profit hit a record ₹1,817 cr in FY26 and ₹713 cr in Q1FY27 alone. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E and ROE of ~19%, close to the street. The question is the multiple. The street (Motilal Oswal) values IIFL **on P/B, as a sum of its parts** (~${n2(sotpMult)}x book). The house rule, built on the stock's own ${PB21.med.toFixed(1)}x median forward P/B since 2021 and the sector's move, gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The recovery is gold, and it is real', p: `Gold loans went from ₹21,022 cr (Mar-25) to ₹${n0(QL.gold)} cr (Jun-26), from 27% to 51% of AUM, at an 18.6% yield and 0.6% gross NPA. Group gross NPA fell to 1.55%; Q1FY27 ROE was 19.5% annualised. Management targets ~20% AUM growth and 18-20% ROE for FY28-29; we are inside that range with credit cost held higher.` },
    { h: 'The parent is short of capital', p: `Standalone CRAR was ${n1(Q1.crarSa)}% in Jun-2026 against a 15% minimum (CET1 ~12.2%); the subsidiaries are held at cost and their surplus does not help. The MD: "we need to fix the capital adequacy issue in the parent company". Options include a QIP, a Samasta stake sale and perpetual debt. We put no raise in the base case (nothing was sized by 30-Sep); a ₹3,000 cr raise at today's price would lift the target slightly.` },
    { h: 'The record is two years long', p: 'The RBI\'s 2024 findings were about the core process of a gold lender. The book LTV rose from 63% to 70% in Q1FY27 as competition heated up; banks and new NBFCs are adding thousands of gold-loan branches. The market has never paid more than 2.1x forward book for IIFL since 2021, and only 1.2x since the embargo was lifted.' },
    { h: 'Valuation: fair, with the SOTP as upside', p: `At ₹${n0(price)} the stock trades at ${n1(trailPb)}x FY26 book and ${n2(fwdPbNow)}x our FY28E book. Our target implies ${n2(V.tp / ((F.bvps[0] + F.bvps[1]) / 2))}x book at the target date. Cross-checks: justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}, P/E ₹${n0(mv('pe').value)}, Motilal Oswal's SOTP on our book ₹${n0(sotpPs)}.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on AUM)', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): gold growth, LTV and credit cost against the 1.5-1.7% guide.',
    'A capital decision at the parent: QIP size and price, a Samasta stake sale, or perpetual debt.',
    'Gold price and competition: new entrants\' branch roll-outs and pricing.',
    'Housing arm: whether AUM growth reaches the guided 17-18% and the micro-LAP and BLC books stabilise.',
    'Credit ratings: a Fitch upgrade would lower foreign funding costs.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 6 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: the embargo year, then +38%', unit: 'Consolidated AUM incl. off-book at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', highlight: 'FY25', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'column', title: 'Gold loans: from 27% to 51% of AUM in five quarters', unit: 'Gold-loan AUM (₹ crore), quarter-end', x: SG.quarterly.map(q => q.q), series: [{ name: 'Gold loans', values: SG.quarterly.map(q => q.gold), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation p18; Q1FY27 presentation p9' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE: 3% in FY25, ~19% on our forecasts', unit: 'Return on average attributable equity (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'The parent is the capital constraint', unit: 'CRAR, Jun-2026 (%); minimum 15%', x: ['IIFL Finance (standalone)', 'IIFL Home Finance', 'IIFL Samasta'], series: [{ name: 'CRAR', values: [Q1.crarSa, Q1.crarHfc, Q1.crarSamasta], fmt: 'n1' }], labels: 'all', highlight: 'IIFL Finance (standalone)', lines: [{ v: 15, axis: 'x', text: 'Minimum', color: '#b4232a' }], source: 'Q1FY27 presentation p13' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: median ${PB21.med.toFixed(1)}x since 2021; ${n2(fwdPbNow)}x on 30-Sep`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2019-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2019-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: PB21.med, text: `Median since 2021: ${PB21.med.toFixed(1)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; attributable book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.filter(s => s.tp).map(s => s.broker), 'MOSL SOTP on our book', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.filter(s => s.tp).map(s => s.tp), Math.round(sotpPs), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Motilal Oswal (23-Jul-2026); HSBC via ScanX (1-Apr-2026, secondary); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.funding, P4.subsidiaries, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
