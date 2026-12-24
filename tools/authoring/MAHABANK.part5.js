// Bank of Maharashtra report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./MAHABANK.ctx');
const { C, D, F, fin, n0, n1, n2, pc, ST, tpMed, tpLo, tpHi, EQ } = X;
const OW = D.ownership, GV = C.governance, SE = D.street.streetEstimates;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The Government of India owned ${OW.government}% at Jun-2026, domestic institutions ${OW.dii}% (LIC is the largest: it raised its stake from 4.05% to 7.10% in the Oct-2024 QIP, Business Standard), foreign investors ${OW.fii}% and ${n0(OW.shareholders)} individuals and others ${OW.public}%. ${OW.history}. The free float (~26%) is small and mostly institutional; each QIP or offer for sale has been a large addition to tradable supply.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'How the government stake came down', head: ['Date', 'Event', 'Government stake after'], rows: [
      ['Mar-2021', 'After recapitalisation', '93.33%'], ['Jul-2021', 'QIP ₹404 cr', '90.97%'], ['Jun-2023', 'QIP ₹1,000 cr', '86.46%'], ['Oct-2024', 'QIP ₹3,500 cr at ₹57.36', '79.60%'], ['Dec-2025', `OFS up to 6% at a ₹${EQ.ofs.floor} floor`, '73.60%'],
    ], source: 'Screener.in shareholding (BSE filings); Business Standard; Q3FY26 call' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a well-run state bank, with the usual state-bank board and capital constraints',
  blocks: [
    { p: `Nidhu Saxena has been MD & CEO since 27-Mar-2024 (earlier Executive Director of Union Bank of India; AR FY26); Rohit Rishi and Prabhat Kiran are Executive Directors. As in every nationalised bank, the government appoints the MD, executive directors and most of the board, sets pay and approves equity raises. The FY26 secretarial audit records that the board had no independent woman director, that independent directors were below half the board, and that the Risk Management Committee could not be constituted until 27-Mar-2026; management's reply is that board appointments are made by the Government of India and vacancies have been referred to the Department of Financial Services (AR FY26). The RBI imposed penalties of ₹0.70 cr under the Banking Regulation Act in FY26 (₹1.32 cr in FY25) and ₹0.003 cr under the Payment and Settlement Systems Act (AR FY26 p.161); the bank states there were no other penalties or strictures on capital-market matters in the last three years (AR FY26 p.97). The auditors' opinion is unmodified.` },
    { verdicts: [
      ['Ownership structure', 'Moderate', 'Government 73.6%; minority shareholders have no say on appointments or capital.', 'Further sell-downs and QIPs are a supply overhang.'],
      ['Management quality', 'Strong', 'Delivered the best growth, cost and asset-quality ratios in the PSU group since FY22; guidance met or beaten in FY26.', 'Tenure is set by the government, not the board.'],
      ['Board', 'Weak', 'Secretarial-audit observations: too few independent directors, no independent woman director, a risk committee missing until Mar-2026.', 'A structural PSU issue, not misconduct.'],
      ['Disclosure', 'Moderate', 'Quarterly NPA, CASA, NIM, RAM mix and capital ratios; detailed annual report.', 'Presentations and transcripts were hard to retrieve for this report.'],
      ['Regulatory record', 'Strong', 'RBI penalties ₹0.70 cr (FY26) and ₹1.33 cr (FY25): small operational items.', 'Clean.'],
      ['Capital allocation', 'Moderate', 'Three QIPs since 2021, all above book; dividend ~22-24% of profit.', 'Raises were accretive to book per share but dilute ROE; another ₹5,000 cr is planned.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (directors, secretarial audit, notes); Q3FY26 call; GAM Research' },
    { callout: '**Our view (AMBER):** no sign of misconduct; the amber reflects government control of the board and of capital raising, and the board gaps the secretarial auditor recorded, which minority shareholders cannot fix.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +7% in FY27E as tax rises, then ~6-10% a year; ROE eases from 23% to 18%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Profit before tax (₹ cr)', ref: 'fin.pbt', fmt: 'num' }, { name: 'Tax rate (%)', ref: 'fin.taxRate', fmt: 'pct' },
      { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' },
      { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. No new equity assumed (the ₹5,000 cr raise awaited government approval).' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'HSIE (21-Apr-2026)', 'Comment'], wide: [3], rows: [
      ['FY27E profit (₹ cr)', '{{F.pat.0|num}}', n0(SE.FY27E.patBn * 100), 'Close'],
      ['FY28E profit (₹ cr)', '{{F.pat.1|num}}', n0(SE.FY28E.patBn * 100), 'Close: both see slow growth as tax normalises'],
      ['FY28E book / ABV per share (₹)', '{{F.bvps.1|n1}} (book)', `${SE.FY28E.abvps} (ABV)`, 'ABV deducts net NPA (~₹0.5 a share)'],
      ['FY27E / FY28E ROE (%)', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', `${SE.FY27E.roe} / ${SE.FY28E.roe}`, 'Similar path'],
      ['FY28E net advances (₹ cr)', '{{F.aum.1|num}}', n0(SE.netAdvBn.FY28E * 100), 'HSIE assumes 18% a year; we slow to 16%'],
    ], source: 'HSIE results note (21-Apr-2026); no consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** little on earnings. Our profit is 2-4% above HSIE\'s (its credit-cost and tax assumptions are not shown in the note we read), while we assume slower loan growth. The difference from the street is in the multiple, not the numbers.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys and a Hold; targets ₹${n1(tpLo)}-${n1(tpHi)}, median ₹${n1(tpMed)}`,
  blocks: [
    { p: 'Coverage is thin. HSIE (Buy, ₹90, 21-Apr-2026) values the bank at 1.5x Mar-28E adjusted book, calling it a "sustained outperformer" with a superior deposit franchise, while expecting agri and MSME stress to rise. Systematix downgraded to Hold (₹96) on 7-Jul-2026 after the stock reached its earlier ₹88 target (1.5x FY28E adjusted book in April). Ajcon (Buy, ₹95.9, 30-Jul-2026) applies 2.25x to current (Q1FY27) book, a method not comparable with the others. We found no note from the larger brokerages after Q1FY27.' },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Agri and MSME stress will rise (farm-loan waivers)', 'HSIE', 'Possible; our bear case lifts credit cost to ~1.6%.'],
      ['NIM pressure specific to the bank', 'Systematix', 'Agree: NIM 3.95% → 3.79% in a year; we model further mild compression.'],
      ['CD ratio of 88.8% limits growth', 'Ajcon', 'Agree: the key constraint; we slow loan growth to 16% / 15%.'],
      ['A ~20% ROE deserves 1.5x+ forward book', 'HSIE, Systematix', 'On intrinsic value yes (justified P/B ~2.3x); our house rule anchors on the stock\'s own history and gives less.'],
    ], source: 'Broker notes, Apr-Jul 2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
