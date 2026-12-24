// AU SFB report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./AUBANK.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, CONS, SE, tpHi, tpLo, tpMed, tpMean } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoters (founder Sanjay Agarwal and family) held ${OW.promoters}%, foreign institutions ${OW.fii}%, domestic institutions ${OW.dii}% and the public ${OW.public}% (${n0(OW.shareholders)} shareholders). ${OW.trend} The promoter share fell from 25.45% to 22.92% in the quarter of the Fincare merger, when new shares were issued to Fincare's holders; we have not seen a disclosure of promoter sales and do not infer one. We have not read the named-holder list for Jun-2026 (gap).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding, 30-Jun-2026 vs two years earlier', head: ['Holder', 'Mar-2024', 'Jun-2025', 'Jun-2026'], rows: [
      ['Promoters', '25.45%', '22.85%', `${OW.promoters}%`], ['Foreign institutions', '39.37%', '37.68%', `${OW.fii}%`], ['Domestic institutions', '22.77%', '28.86%', `${OW.dii}%`], ['Public', '12.40%', '10.59%', `${OW.public}%`],
    ], source: 'BSE shareholding pattern via Screener.in' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: founder-led, a deep bench, only token regulatory penalties',
  blocks: [
    { p: 'AU is run by its founder, Sanjay Agarwal (MD & CEO), whose tenure the RBI extended for three years to Apr-2029. The bench has been deepened ahead of the universal-bank transition: Uttam Tibrewal (Deputy CEO, retail; his whole-time-director term ended in Apr-2026), Yogesh Jain (elevated from COO to Deputy CEO in Jul-2026), Vivek Tripathi (Executive Director and Chief Credit Officer), CFO Gaurav Jain, and new hires in risk (a Chief Risk Officer designate) and technology in Q1FY27.' },
    { verdicts: [
      ['Founder and promoters', 'Strong', '30 years building the business; 22.7% stake; tenure to Apr-2029 approved by the RBI', 'Aligned, but key-person risk'],
      ['Succession', 'Moderate', 'Two Deputy CEOs and an ED-CCO named in 2025-26 ("succession planning", Q4FY26 call)', 'Improving'],
      ['Regulatory record', 'Good', 'Only token RBI penalties found (₹5,000-10,000 in 2024 for ATM cash-outs and a branch\'s note-exchange awareness; one waived)', 'No material action found by 30-Sep-2026'],
      ['Guidance reliability', 'Moderate', 'FY25 credit costs far above plan after the MFI cycle; growth guidance met; ROA 1.8% "target" hedged', 'Discount credit promises'],
      ['Provisioning and disclosure', 'Moderate', 'Detailed segment, NPA-movement and ROA-tree disclosure; specific PCR 64%; voluntary tightening in Q1FY27', 'Good disclosure, thin cover'],
      ['Capital allocation', 'Moderate', 'Equity raised in FY21 and FY23; Fincare bought with shares at the top of the MFI cycle; token dividend', 'Dilution has been part of the model'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Company calls and presentations (Apr-Sep 2026); bank\'s RBI-penalty disclosure (8-Nov-2024); Screener.in' },
    { callout: `**Our view:** governance is GREEN on what we could check. ${GV.provisioningPolicy} The thing to watch is the regulator: the universal-bank decision, and how ECL is implemented, are both in the RBI's hands.` },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(F.epsGrowth[0])}% in FY27E, then ~20-25% a year; ROE 16-18%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ avg advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. FY25 ratios distorted by the Fincare merger (book in closing, not opening, advances). Dividend ₹1 a share for FY25; we model a 3% payout.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'JM Financial (25-Jul)', 'Arihant (27-Jul)', 'Emkay (28-Apr)'], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n2}}', n1(SE.jm.eps.FY27E), n1(SE.arihant.eps.FY27E), n1(SE.emkay.eps.FY27E)],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n1(SE.jm.eps.FY28E), n1(SE.arihant.eps.FY28E), n1(SE.emkay.eps.FY28E)],
      ['FY29E EPS (₹)', '{{F.eps.2|n2}}', '–', n1(SE.arihant.eps.FY29E), n1(SE.emkay.eps.FY29E)],
      ['FY28E book / adj. book per share (₹)', '{{F.bvps.1|n1}}', '–', `${n0(SE.arihant.abv.FY28E)} (ABV)`, `${n1(SE.emkay.bvps.FY28E)} / ${n1(SE.emkay.abv.FY28E)}`],
      ['FY28E ROE (%)', '{{F.roe.1|pct}}', `${n1(SE.jm.roe.FY28E)}%`, '–', `${n1(SE.emkay.roe.FY28E)}%`],
    ], source: 'JM Financial (25-Jul-2026), Arihant Capital (27-Jul-2026), Emkay (28-Apr-2026, pre-Q1). No dated consensus EPS was available to us (gap).' } },
    { callout: `**Where we differ:** we are in line with the street on FY27E and 3-6% below JM and Emkay on FY28E, because we add ~10bp of ECL-driven credit cost from FY28E and normalise treasury income at ₹150 cr. Our book per share is close to Emkay's. Like the brokers, we assume no equity raise.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `After Q1FY27 (25-Jul-2026) 25 brokers revised their targets (Business Today, 27-Jul-2026); we could date ${ST.length} of them. Most are positive: Motilal Oswal (₹1,275, 3.4x FY28E book), Jefferies and Investec (₹1,270), ICICI Securities (₹1,250, Buy), JPMorgan (₹1,230), Arihant (₹1,222, 3.0x FY29E adjusted book), Morgan Stanley (₹1,205), Ashika (₹1,195, 3.25x Jun-28E adjusted book, "in line with its 5-year average") and JM Financial (₹1,165, upgraded to Buy, 3.1x FY28E book). Nomura and UBS are Neutral (₹1,150-1,180); Kotak (₹925) and Ambit (₹900) say Sell; Emkay (₹950, Reduce, Apr-2026) calls valuation expensive with "no margin of safety"; BNP Paribas has the lowest target (₹800). The median is ₹${n0(tpMed)} (${pc((tpMed / price - 1) * 100)} vs the 30-Sep price), the mean ₹${n0(tpMean)}; Bloomberg's consensus target was ₹${n1(CONS.bloombergMeanTp)} on 27-Jul.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Valuation is expensive for a ~16% ROE bank', 'Emkay, Kotak, Ambit', 'Agree on fundamentals: our justified P/B and residual income are below the price. Our rule-based target is a relative-value call.'],
      ['Specific PCR of 64% is "sub-par"', 'Emkay', 'Agree; ECL from Apr-2027 is the test.'],
      ['Cost-to-income near 57-59% during the universal-bank build', 'Emkay', 'Agree; we model only 15bp a year of improvement.'],
      ['Universal-bank licence will cut funding costs and re-rate the stock', 'JM Financial, the bulls', 'Plausible but undated: in our bull case only.'],
      ['NIM pressure from deposit competition and rate direction', 'JM ("margin normalisation")', 'Agree: we hold cost of funds flat and let yields drift down.'],
    ], source: 'Broker notes and press, Apr-Jul 2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
