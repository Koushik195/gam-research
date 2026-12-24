// Central Bank of India report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street.
const X = require('./CENTRALBK.ctx');
const { D, F, n0, n1, n2, pc, price, ST, tpMed, ppopF, ciF, mps } = X;
const OW = D.ownership;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In the June 2026 pattern the President of India (the government) held ${OW.promoter}% as promoter, domestic institutions ${OW.dii}%, foreign portfolio investors ${OW.fii}% and the public ${OW.public}% (${n0(OW.shareholders)} shareholders). The May-2026 OFS moved ~8 points from the government to others: domestic institutions rose from ${OW.prior.dii}% to ${OW.dii}% and the public from ${OW.prior.public}% to ${OW.public}%. Named institutional holders above 1% are not in our sources (gap); we do not infer who bought.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding by category (%)', head: ['Category', 'Dec-2024', 'Mar-2025', 'Mar-2026', 'Jun-2026'], rows: [['Government (promoter)', '93.08', '89.27', n2(OW.prior.promoter), n2(OW.promoter)], ['Domestic institutions', '2.82', '5.87', n2(OW.prior.dii), n2(OW.dii)], ['Foreign portfolio investors', '0.44', '1.27', n2(OW.prior.fii), n2(OW.fii)], ['Public and others', '3.65', '3.59', n2(OW.prior.public), n2(OW.public)]], source: 'BSE shareholding patterns via Screener.in' } },
    { callout: `**So what:** with ~19% free float, the stock is thinly traded and its price is set at the margin by the government's sales. Another ~${n1(mps.sellPct)}% has to come to market before the 75% rule is met.` },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a state bank run to government rules, with a better recent record',
  blocks: [
    { p: 'The board and top management are appointed by the government: MD & CEO Kalyan Kumar, executive directors M V Murali Krishna, Mahendra Dohare and E Ratan Kumar, a government nominee director, an RBI nominee director and two shareholder directors (corporate presentation, as of 13-Aug-2026). The RBI placed the bank under Prompt Corrective Action in June 2017 "in view of high net NPA and negative RoA" and lifted it in September 2022 (RBI communication of 20-Sep-2022). We found no regulatory penalty or auditor qualification in the sources we read for FY25-Q1FY27 (we did not read the FY26 annual report in full).' },
    { verdicts: [
      ['Owner', 'Moderate', 'Government 81.19%; recapitalised the bank through FY22; sells down for listing compliance.', 'Support in a crisis; minority holders bear the share-sale overhang and policy lending.'],
      ['Regulatory history', 'Weak (past)', 'PCA Jun-2017 to Sep-2022, the longest among the 2017 banks.', 'Fixed, but recent; it explains the discount.'],
      ['Management', 'Moderate', 'Guidance largely met in Q1FY27 (growth, NIM, credit cost); missed on CASA, GNPA and slippage.', 'Credible on targets; government-appointed tenures limit continuity.'],
      ['Disclosure', 'Moderate-Strong', 'Detailed NPA movement, SMA and restructured book, other-income break-up, ECL estimate.', 'Missing: reconciliation of reported book value to the balance sheet.'],
      ['Shareholder compliance', 'Watch', 'Minimum public shareholding not met by the 1-Aug-2026 deadline.', 'A further sale or QIP is coming; timing unknown.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'Business Standard (14-Jun-2017); corporate presentation p4-p5 (30-Sep-2026); Q1FY27 presentation p49; Screener shareholding' },
    { callout: '**Our view: AMBER.** Nothing in the recent record worries us beyond what applies to every state bank (government-appointed management, policy priorities, share sales on the government\'s timetable). The PCA history and the missed public-shareholding deadline keep it from GREEN.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +21% in FY27E, a dip in FY28E as ECL starts and recoveries fade, ROE ~11-13%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in; GAM estimates. Pre-provision profit (NII + other income − opex): ₹${n0(ppopF[0])} / ${n0(ppopF[1])} / ${n0(ppopF[2])} cr FY27-29E; cost-to-income ${n1(ciF[0])}% / ${n1(ciF[1])}% / ${n1(ciF[2])}%.` } },
    { callout: '**Against the street:** we found no broker forecasts for Central Bank dated on or before 30-Sep-2026 (HDFC Securities\' February note is not readable to us) and no dated consensus, so we cannot compare estimates line by line (gap). Against management\'s FY27 guidance our numbers sit at the top of the loan-growth range (16%), with ROA ~{{F.roa.0|pct}} on total assets (guidance "1% and above") and credit cost {{F.creditCost.0|pct}} of advances (guidance up to 0.75%).' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: thin coverage, one dated call (HDFC Securities, fair value ₹44)',
  blocks: [
    { p: `Coverage of Central Bank is thin. The only dated call we found standing on 30-Sep-2026 is HDFC Securities' retail research (HSL Prime stock update, 26-Feb-2026): buy on dips at ₹35-37, add at ₹30-32, fair value ₹${n0(tpMed)} over four quarters, ${pc((tpMed / price - 1) * 100)} vs the 30-Sep close of ₹${n2(price)}; its method is not in the summaries we could read. Two undated blog mentions (JM Financial Neutral ₹39, Kotak Neutral ₹34) could not be verified and are not used. We found no institutional initiation or Q1FY27 results note from the large brokers. Thin coverage is itself part of the story: a ~19% free float and a government seller leave little room for institutional interest.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source', 'Our view'], wide: [0, 2], rows: [
      ...D.critiques.map(([a, w]) => [a, w, a.startsWith('Profit leans') ? 'Agree: we fade recoveries and treasury; FY28E profit dips.' : a.startsWith('Fast corporate') ? 'Agree: NII grows slower than loans in our model.' : a.startsWith('Free float') ? 'Agree: the main reason the stock sits below book; a risk, not in our multiple.' : 'Agree: we spread ~₹600 cr a year from FY28E.']),
      ['A PSU bank at 0.6x forward book with 12-13% ROE is simply mispriced', 'GAM Research', 'Partly: the discount to the PSU set is about history, agri/MSME risk and supply; the rule gives 0.75x, not the set\'s ~1x.'],
    ], source: 'Q1FY27 presentation and call; Business Today (22-May-2026); GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
