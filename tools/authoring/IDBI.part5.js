// IDBI Bank report, part 5: ownership (Jun-2026) and minimum public shareholding, management and governance, forecasts
// vs the street, street view (no broker coverage: deal references).
const X = require('./IDBI.ctx');
const { C, D, F, n0, n1, n2, pc, x2, price, Q1, SALE, OWN, ppopF, ciF, deal } = X;
const MPS = C.mps, GOV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `LIC holds ${OWN.lic}% (${n0(OWN.licShares / 1e7)} cr shares) as promoter "with management control" and the Government of India ${OWN.goi}% (${n0(OWN.goiShares / 1e7)} cr shares) as co-promoter "without management control" (AR FY26, shareholding at 31-Mar-2026; unchanged at Jun-2026, Q1FY27 presentation p32). Together 94.72%. The other 5.28% is the free float; foreign and domestic institutions together hold well under 1% (charts below).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Before and after the proposed sale (%)', head: ['Holder', 'Jun-2026', 'After a 60.72% sale', 'Note'], wide: [3], rows: [
      ['LIC (promoter)', n2(OWN.lic), `~${SALE.residualLic}`, 'Sells 30.24%'], ['Government of India (co-promoter)', n2(OWN.goi), `~${SALE.residualGoi}`, 'Sells 30.48%; SEBI allows reclassification as public (voting ≤15%)'],
      ['Buyer', '–', '60.72', 'Plus any shares tendered in the open offer'], ['Public', '5.28', '5.28 (less any tendered)', 'Must reach 25% within a year of the sale (SEBI)'],
    ], source: 'AR FY26 pdf p218; Business Today (4-Jan-2023); Reuters (5-Jan-2023); Outlook Business (6-Jan-2023)' } },
    { callout: `**Minimum public shareholding:** ${MPS.status}` },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a state-controlled board waiting for a new owner',
  blocks: [
    { p: `Rakesh Sharma is MD & CEO, with Deputy MDs Jayakumar S. Pillai and Sumit Phakka (AR FY26). LIC, as the promoter with management control, nominates directors; the government also has a nominee (AR FY26). Regulators' actions disclosed in the AR's governance report for the last three years: ${GOV.penalties.map(p => `${p.what} (${p.date.split('-').reverse().join('-')})`).join('; ')}. Both are small; we found no larger action in our sources.` },
    { verdicts: [
      ['Owner', 'Moderate', 'LIC (management control) and the government; a sale process running since Oct-2022.', 'Strategy and dividends wait on the sale; minority holders have little say.'],
      ['Regulatory record', 'Moderate', 'PCA from May-2017 (exit date not in our sources); RBI penalties of ₹31.80 lakh (May-2025) and ₹36.30 lakh (Mar-2025).', 'Past problems were credit, not conduct; recent penalties are small.'],
      ['Disclosure', 'Strong', 'Core NIM, provision break-up, NPA movement, TWO pool, SMA, guidance in every presentation.', 'Lets us strip out one-offs.'],
      ['Capital allocation', 'Weak', 'CRAR 26.9% vs an 18% floor; no FY26 dividend.', 'Surplus capital sits idle pending the sale.'],
      ['Sale process', 'Watch', 'Bids below reserve price in Feb-2026; revised bids under evaluation (PTI, 25-Sep-2026).', 'Terms and the open-offer price will test how minorities are treated.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'AR FY26 (pdf p6, p100, p221); PTI (25-Sep-2026); Q1FY27 presentation' },
    { callout: '**Our view: AMBER.** No conduct red flags in our sources, and disclosure is good. But the bank has been run for three years as an asset for sale, with capital and dividend decisions deferred; minority shareholders hold 5% and depend on the terms the sellers agree.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: profit resets ~30% lower in FY27E, then grows slowly; ROE ~9%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in; GAM estimates. Pre-provision profit (NII + other income − opex): ₹${n0(ppopF[0])} / ${n0(ppopF[1])} / ${n0(ppopF[2])} cr FY27-29E; cost-to-income ${n1(ciF[0])}% / ${n1(ciF[1])}% / ${n1(ciF[2])}%.` } },
    { callout: `**Versus the street:** there is no dated broker forecast or consensus for IDBI (gap). Versus management: we are below its ROA/ROE targets (1.5% / 15%) because we assume no write-backs, little treasury income and no tax-refund interest; on reported Q1FY27 numbers annualised (ROA ${Q1.roa}%, ROE ${Q1.roe}%) the bank already meets them.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker coverage; the market anchors on the reported bid',
  blocks: [
    { p: `${D.street.coverage} ${D.street.method}` },
    { exhibit: { type: 'table', title: 'Critiques and our view', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ...D.critiques.map(([a, w], i) => [a, w, ['Agree: our FY27E profit is ~30% below FY26.', 'Agree: ROE ~9% on our numbers.', 'Agree: the bear case assumes it.', 'Agree; we forecast from the Q1FY27 run-rate, not FY26.'][i] || '']),
      ['A buyer will pay a control premium, so the stock is worth at least the bid', 'Market (implied)', `Only if the sale closes; the reported ₹${deal.bid} is ${pc(deal.vsPrice)} vs the close, so the price already assumes it.`],
    ], source: 'GAM Research; company data; PTI (25-Sep-2026)' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
