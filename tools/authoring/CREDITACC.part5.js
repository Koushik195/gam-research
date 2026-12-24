// CreditAccess Grameen report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street,
// street view and critiques.
const X = require('./CREDITACC.ctx');
const { C, D, F, A, fin, fi, n0, n1, n2, pc, ST, SE, tpHi, tpLo, tpMed, Q1 } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoter, CreditAccess India B.V. (Amsterdam), held ${OW.promoterGroup}%; foreign investors held ${OW.fii}%, domestic institutions ${OW.dii}% and retail and others ${OW.public}%. The promoter is itself owned by impact investors and family offices (Olympus ACF 15.3%, Asia Impact Invest 9.1%, Asian Development Bank 8.5%, individuals, HNIs and family offices 67.1%). On 6-Aug-2026 it sold 36,57,500 shares (2.28%) in a block deal "to provide liquidity to long-term investors and enhance the company's free float", which on our arithmetic leaves ~63.9%. The number of shareholders fell from 1,25,004 (Dec-2024) to 79,071 (Jun-2026).` },
    ...base.blocks,
    { p: `**The stake sale.** The promoter has been reported to be seeking a buyer since 2024. Business Standard reported in Aug-2024 that it was seeking a ~$2.7 bn valuation; in Jan-Feb 2026 media reports said Axis Bank was evaluating, and then was the only bidder for, the promoter's stake at ~2.6x trailing book. Axis Bank said it does not comment on "unsubstantiated and baseless market rumours". No transaction for the control stake had been announced by 30-Sep-2026. We treat it as an open question with two-sided risk: a sale to a bank could bring cheaper funding, or a change in strategy and pricing; an open-market sell-down would add supply.` },
    { exhibit: { type: 'table', title: 'Top institutional holders named by the company, Jun-2026', head: ['Holders (alphabetical; the company gives no stakes)'], rows: OW.holders.replace(/^[^:]*:\s*/, '').split(', ').map(h => [h]), source: 'Q1FY27 presentation p22' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a professional board, a smooth succession, and a promoter heading for the exit',
  blocks: [
    { p: 'CreditAccess has no individual promoter: control sits with CreditAccess India B.V., a Dutch holding company owned by impact investors and family offices. The business is run by professional managers. Ganesh Narayanan, who joined as Deputy CEO in Jul-2021, is MD & CEO, succeeding Udaya Kumar Hebbar; Nilesh Dalvi is CFO and Gururaj Rao COO. Half the board is independent and a quarter are women (Jun-2026).' },
    { verdicts: [
      ['Promoter and sponsor', 'Moderate', 'A financial owner that kept control through Covid and the FY25 stress; now selling down (blocks in Jun-2023 ~5.8%, Aug-2026 2.28%) and reportedly seeking a buyer for control.', 'An overhang until resolved; the next owner matters for strategy.'],
      ['Management quality', 'Good', 'Profitable through Covid and the FY25 stress; disciplined collections; succession to the Deputy CEO hired in 2021.', 'The team has managed a full cycle.'],
      ['Guidance discipline', 'Moderate', `FY26 credit cost guided 5.5-6.0%, delivered ${X.AK.FY26.creditCostCo}% (with a voluntary ECL change); ROA/ROE slightly below guidance.`, 'Misses are small and explained; guidance is not padded.'],
      ['Regulatory and conduct record', 'Good', 'No RBI action against the company found in our sources; one open income-tax demand (₹122.63 cr, AY2018-19) the company considers remote.', 'Clean, with one item to watch.'],
      ['Related parties', 'Not fully checked', 'Single listed operating company after the Madura merger; Madura minority holders received shares under an NCLT-approved scheme. The FY26 related-party note was not available to us.', 'No concern found, but a gap.'],
      ['Disclosure', 'Good', 'Quarterly PAR by state, stage-wise provisioning, credit-cost bridge, ALM and liquidity schedules.', 'Among the best in Indian microfinance.'],
      ['Capital allocation', 'Good', 'No equity raised since FY22; growth funded by retained profit; one dividend in FY25 (an 11% payout per Screener), none for FY26.', 'Shareholders have not been diluted.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Company presentations and calls; FY23 Annual Report; Business Standard, Outlook Business, Angel One news; GAM Research' },
    { callout: '**Our view:** governance is GREEN on how the company is run and AMBER on who will own it. Nothing we found suggests minority shareholders have been treated unfairly; the open question is whether the promoter\'s exit happens through a single buyer (which could carry a premium or a change in strategy) or through repeated block sales into the market.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit doubles in FY27E, then grows ~17% a year at an ~18% ROE',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Engine basis (ratios on average March AUM), so ratios differ from the company\'s; no new shares assumed; no dividend for FY27E, 10% payout from FY28E.' } },
    { p: `FY27E EPS of ₹{{F.eps.0|n2}} is more than double FY26's ₹${n2(A.eps[X.b])}, but most of the step is already in hand: Q1FY27 PAT of ₹${Q1.pat} cr annualises to ₹${n0(Q1.pat * 4)} cr, above our FY27E of ₹{{F.pat.0|num}} cr. After FY27E, profit grows with the book (~20%) less the planned price cuts; we hold credit cost at 3.0%, close to the company's long-run average outside shock years plus a cushion.` },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      ['FY27E PAT (₹ cr)', '{{F.pat.0|num}}', n0(SE.iciciDirect.patFY27), 'ICICI Direct (27-Jul-2026)'],
      ['FY28E PAT (₹ cr)', '{{F.pat.1|num}}', n0(SE.iciciDirect.patFY28), 'ICICI Direct'],
      ['FY27E / FY28E book per share (₹)', '{{F.bvps.0|n1}} / {{F.bvps.1|n1}}', `${n1(SE.iciciDirect.abvFY27)} / ${n1(SE.iciciDirect.abvFY28)}`, 'ICICI Direct (adjusted for net NPAs)'],
      ['FY27E / FY28E ROE (%)', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', `${SE.iciciDirect.roeFY27}% / ${SE.iciciDirect.roeFY28}%`, 'ICICI Direct; Motilal Oswal FY28E ~20%'],
      ['FY28E ROA (%)', '{{F.roaAum.1|pct}} on AUM', `~${SE.mosl.roaFY28}%`, 'Motilal Oswal (25-Jul-2026)'],
      ['AUM growth FY26-FY28E (a year)', '{{F.aumGrowth.0|pct}}', `${SE.mosl.aumCagr}%`, 'Motilal Oswal'],
    ], source: 'Broker notes and summaries dated Jul-2026; no dated consensus EPS was available to us (gap).' } },
    { callout: `**Where we differ:** we are ${pc((F.pat[0] / SE.iciciDirect.patFY27 - 1) * 100)} below ICICI Direct on FY27E profit and ${pc((F.pat[1] / SE.iciciDirect.patFY28 - 1) * 100)} on FY28E. The gap is mostly credit cost and margin: we assume the price cuts happen and credit cost stays at 3%, a cushion for the next state-level or political shock; the brokers assume ~5% ROA is sustained. On book value we are close, because both of us expect little dividend.` },
  ],
};

const views = [
  'Agree: we value on a through-cycle ROE (~18%), not on Q1\'s 24%, and our credit cost (3.0-3.3%) is above Q1\'s run-rate.',
  'Agree: we use credit cost, not GNPA, as the asset-quality measure.',
  'Agree: our bear case is a Karnataka-type shock (credit cost +2pp) in FY28E.',
  'Partly agree: the early data (Stage 2/3 of retail finance) is fine, but the book has not been through a cycle.',
  'Agree: it is the main event risk for the stock; we cannot price it and do not assume a premium.',
  'Agree in part: our rule-based multiple is below every broker; the reason is the sector de-rating since 2021, not a view that the business is worse.',
];
const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all positive, targets ₹${n0(tpLo)}-${n0(tpHi)}`,
  blocks: [
    { p: `On 30-Sep-2026 all seven brokers we could find were positive. **Buy**: Motilal Oswal ₹1,880 (2.5x Mar-28E book, 25-Jul), Axis Direct ₹1,840 (23-Jun), ICICI Direct ₹1,800 (2.5x FY28E book, 27-Jul), ICICI Securities ₹1,750 (25-Jul) and Emkay ₹1,750 (10-May). **Accumulate**: Deven Choksey ₹1,691 (28-Jul) and Geojit ₹1,520 (25-May). The median target was ₹${n0(tpMed)}. Every note predates the fall from ₹1,593 (31-Jul) to ₹1,272 (30-Sep). The brokers agree the cycle has turned; the argument is about the multiple, and the two who disclose theirs pay 2.5x FY28E book.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Our view'], wide: [0, 1], rows: D.critiques.map((a, i) => [a, views[i]]), source: `Broker notes, company filings; GAM Research. ${ST.length} notes in the street table.` } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
