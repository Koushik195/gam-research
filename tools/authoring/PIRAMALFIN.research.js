// Piramal Finance report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, franchise and AUM mix, spread and NIM, asset quality, funding, capital, ROA tree, moat, Q1FY27 and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in PIRAMALFIN.ctx.js. Forecast and valuation figures are live tokens ({{...}}). As of 30-Sep-2026.
const X = require('./PIRAMALFIN.ctx');
const { F, V, SG, n0, n1, n2, pc, price, pbMult, bvSep28, PB, fwdPb, fwdPbNow, sectorPbL, rating, ST, tpMed, mv, SENS, SOTP, QK, Q1, ASOF_TXT } = X;
const P2 = require('./PIRAMALFIN.part2'), P3 = require('./PIRAMALFIN.part3'), P4 = require('./PIRAMALFIN.part4'), P5 = require('./PIRAMALFIN.part5'), P6 = require('./PIRAMALFIN.part6');
const noSector = SENS.find(s => /No sector/.test(s.label));

const cover = {
  headline: 'The clean-up is done and the retail engine works; at ~1.4x forward book the price already pays for it',
  lead: `Piramal Finance is the former Piramal Enterprises: a ₹1.07 lakh cr lender that bought DHFL out of insolvency in 2021, ran its ₹43,500 cr real-estate book down to ₹2,450 cr, spun off pharma (2022) and in Sep-2025 merged into its own lending subsidiary, relisting as PIRAMALFIN on 7-Nov-2025. Retail is now 85% of AUM, growing ~32% a year, and Q1FY27 profit (₹461 cr) had no one-offs. But ROE is still single-digit (FY26 5.4%, and that was almost all exceptional gains) and ₹3,850 cr of new equity (an Aug-2026 QIP and promoter warrants, both at ₹2,110) will hold it down. The street values it on **P/B (1.4-1.6x FY28-29E book)**. We forecast PAT of ₹${n0(F.pat[0])} / ₹${n0(F.pat[1])} / ₹${n0(F.pat[2])} cr for FY27-29E (ROE {{F.roe.0|pct}}-{{F.roe.2|pct}}, tax-free). The house rule gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)}**: the stock's own ${PB.med.toFixed(2)}x forward median since listing, less the lender set's ${pc(sectorPbL)} move over the same months. Target **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, below every broker (median ₹${n0(tpMed)}). The SELL is marginal: without the sector factor the rule gives ₹${n0(noSector.tp)} (HOLD), and adding Motilal Oswal's stake values on top gives ₹${n0(SOTP.tp)}. We would underwrite ₹${n0(V.tp)}-${n0(noSector.tp)}: fully priced. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The transformation is real', p: 'Retail went from 11% of AUM (FY21) to 85% (Jun-2026) via DHFL and ~700 new branches; the legacy wholesale book fell from ~₹43,500 cr (2022) to ₹2,450 cr. Retail opex/AUM fell ~300bp in 13 quarters to 3.5%; growth-business ROA rose from ~1.5% to 1.9% in a year; AA+ ratings from CRISIL, ICRA and CARE should cut funding costs 50-80bp over 2-3 years.' },
    { h: 'But returns are still low, and partly tax-shielded', p: `FY26 ROE was 5.4% on reported profit that was almost all one-off gains. Our FY27-29E ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} is below a ${n1(V.ke)}% cost of equity, and it pays no tax: ₹16,000 cr of future profit is shielded until ~2032. Taxed at 25%, FY28E ROE would be ~${n1(X.taxedRoe28)}%.` },
    { h: 'Capital is less abundant than the book suggests', p: 'AUM is only 3.7x net worth (Jun-2026), yet Tier 1 is 18.85% and falling ~50bp a quarter: ~₹9,000 cr of net worth (insurance stakes, deferred tax, upfront DA income) does not count. So the company raised ₹2,100 cr by QIP at ₹2,110 (31-Aug-2026; bids reported ~10x) and shareholders approved ₹1,750 cr of warrants at the same price for a promoter-group company (19-Sep). Issued at ~1.6x book, the money adds to book per share but holds ROE down.' },
    { h: 'Valuation: the market already pays a clean-lender multiple', p: `At ₹${n0(price)} the stock trades at ${n2(V.currentPb)}x Mar-26 book and ${n2(fwdPbNow)}x our FY28E book, close to its ${PB.med.toFixed(2)}x median since listing, while listed lenders de-rated ${Math.abs(Math.round(sectorPbL))}% over the same months. Justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) are far below the price; the price implies a ~{{dcf.impliedRoe|pct}} ROE for ever, above what the business has ever earned as a retail lender.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether early bounces among IT-salaried mortgage borrowers stay contained and growth-business ROA keeps rising toward the 2.5% Q4FY27 exit target.',
    'Allotment of the ₹1,750 cr promoter warrants (25% paid upfront, conversion within 18 months) and how fast the QIP money is deployed.',
    'Funding: repricing of liabilities after the AA+ upgrades (management: 50-80bp lower cost over 2-3 years).',
    'Monetisation of the Shriram General Insurance stake and other investments, which would free regulatory capital (Emkay).',
    'Regulation: IRDAI\'s Sep-2026 consultation on loan-linked insurance commissions (part of fee income).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrs = SG.annual.map(a => a.fy), q = SG.quarterly.at(-1);
const xs = [...yrs, 'Q1FY27'], rowsOf = k => [...SG.annual.map(a => a[k] || 0), q[k] || 0].map(v => Math.round(v / 100) / 10);
const retailShare = [...SG.annual, q].map(a => Math.round(a.retail / a.total * 1000) / 10);
const QS = X.M.quarterly, qi = QS.labels.map((l, i) => i);
const fwdChart = fwdPb.map(([d, v]) => [d, Math.round(v * 100) / 100]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'A wholesale lender became a retail one in five years', unit: 'AUM by book (₹ \'000 crore), March; Q1FY27 = Jun-2026', x: xs, series: [{ name: 'Retail', values: rowsOf('retail'), fmt: 'n1' }, { name: 'Wholesale 2.0', values: rowsOf('w2'), fmt: 'n1' }, { name: 'Legacy wholesale', values: rowsOf('legacy'), fmt: 'n1' }, { name: 'Other', values: rowsOf('other'), fmt: 'n1', color: '#9aa5b1' }], minLabel: 6, source: 'Motilal Oswal history table (27-Apr-2026); Arihant and Emkay (Jul-2026). Wholesale 2.0 is inside wholesale before FY26' },
      { type: 'column', title: 'Retail: 11% of AUM in FY21, 85% now', unit: 'Retail AUM ÷ total AUM (%)', x: xs, series: [{ name: 'Retail share', values: retailShare, fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', min: 0, max: 100, source: 'Motilal Oswal; Arihant; GAM arithmetic' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly profit: Q4FY26 was one-offs, Q1FY27 was clean', unit: 'Net profit (₹ crore); Q4FY26 incl. ₹1,326 cr exceptional gains and ~₹1,168 cr legacy provisions', x: QS.labels, series: [{ name: 'Net profit', values: qi.map(i => QS.pat[i]), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Screener.in (merged basis); Motilal Oswal' },
      { type: 'column', title: 'Growth-business ROA: 1.6% to 1.9%; target 2.5% by Q4FY27', unit: 'Growth business return on average AUM, annualised (%)', x: QK.filter(k => k.growthRoAum).map(k => k.q), series: [{ name: 'RoAUM', values: QK.filter(k => k.growthRoAum).map(k => k.growthRoAum), fmt: 'n1' }], labels: 'all', lines: [{ v: 2.5, text: 'Q4FY27 target 2.5%' }], min: 0, max: 3, source: 'Arihant (30-Apr and 17-Jul-2026); Q1FY26 = 1.9% less 33bp' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE stays below the cost of equity through FY29E', unit: `ROE (%); red line = our ${n1(V.ke)}% cost of equity; no tax until ~2032`, x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 16, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Gross and net NPA: stable at 2.3-2.4% / 1.6%', unit: 'Gross / net Stage 3 (% of AUM), quarter-end', x: QK.map(k => k.q), series: [{ name: 'Gross NPA', values: QK.map(k => k.gnpa), fmt: 'n1' }, { name: 'Net NPA', values: QK.map(k => k.nnpa), fmt: 'n1' }], labels: 'ends', min: 0, max: 3.5, source: 'Arihant; Motilal Oswal (company figures)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B since listing: ${n2(fwdPbNow)}x on ${ASOF_TXT}, median ${PB.med.toFixed(2)}x`, unit: `Price ÷ next full-year book per share (x), every weekly close; orange line = our ${pbMult}x`, x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'last', min: 0.8, max: 1.7, lines: [{ v: PB.med, text: `Median ${PB.med.toFixed(2)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices (from the 7-Nov-2025 listing); GAM estimates FY27-28E book' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes dated 17-Jul-2026 (standing on 30-Sep), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
