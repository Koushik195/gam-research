// Kotak Mahindra Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./KOTAKBANK.ctx');
const { C, D, n0, n1, tpMed, tpLo, tpHi } = X;
const OW = D.ownership, SE = D.street.streetEstimates, CR = D.critiques;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `Uday Kotak and the promoter group held ${OW.promoter}% at Jun-2026 (unchanged at ~25.9% since Dec-2023). Domestic institutions held ${OW.dii}% (${OW.diiDec23}% in Dec-2023) and foreign investors ${OW.fii}% (${OW.fiiDec23}% in Dec-2023): a ~14.5-point shift from foreign to domestic owners in two and a half years, through the RBI order, the rate cuts and the CEO news. ${n0(OW.shareholders)} shareholders in all.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a well-run bank in a leadership transition, with a recent regulatory lapse',
  blocks: [
    { p: 'Ashok Vaswani is MD & CEO; he "has decided not to seek re-appointment upon completion of his current term on 31 December 2026" and the board "has initiated the process for the appointment of a new MD & CEO" (AR FY26 directors\' report). Uday Kotak, the founder, is a non-executive director; C S Rajan is the part-time Chairman. Anup Kumar Saha joined the board as a whole-time director from 6-Mar-2026, alongside Paritosh Kashyap and Jaideep Hansraj. Devang Gheewalla is Group CFO. As for every bank, the CEO\'s appointment and pay need RBI approval.' },
    { p: 'The main governance event of recent years was the RBI order of 24-Apr-2024, which stopped the bank from onboarding new customers through its online and mobile channels and from issuing new credit cards. In the bank\'s words, these were "restrictions highlighted in the RBI Order dated 24 April, 2024, which were subsequently removed by its letter dated 12 February, 2025" (AR FY25 p.24). We have not read the RBI\'s own press release (gap); we rely on the company\'s description.' },
    { verdicts: [
      ['Ownership structure', 'Strong', `Founder holds ${OW.promoter}% and sits on the board; institutions ~63%.`, 'Aligned owner; the founder\'s influence on the CEO choice is a question, not a problem.'],
      ['Management succession', 'Watch', 'CEO leaves 31-Dec-2026; successor not named by 30-Sep-2026.', 'The biggest near-term risk to the multiple, both ways.'],
      ['Board', 'Strong', 'Independent part-time Chairman; three whole-time directors with long Kotak careers.', 'Deep internal bench for the succession.'],
      ['Regulatory record', 'Moderate', 'RBI business restrictions Apr-2024 to Feb-2025 (digital onboarding, new cards).', 'Resolved, but recent; any repeat would cost a lot of value.'],
      ['Disclosure', 'Strong', 'Entity-by-entity profit and net worth every quarter; slippages, SMA-2, NIM, cost of funds.', 'Among the best disclosure of any Indian financial group.'],
      ['Capital allocation', 'Moderate', 'Payout <5%; CET1 22%; ₹281 cr Deutsche deal; sold 70% of general insurance at a gain.', 'Disciplined, but too much capital retained for shareholders\' returns.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY25-FY26; Q1FY27 call; BSE shareholding pattern; GAM Research' },
    { callout: '**Our view (AMBER):** we do not apply a governance discount, but the flag is amber for two reasons: the 2024 RBI order is recent, and the CEO succession is open on our as-of date. A credible appointment would turn this green.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: group profit +15% in FY27E, then ~12-13% a year; ROE stays ~11.6%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses incl. insurance (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. FY25 includes the ₹3,013 cr Kotak General gain; FY26 the ₹185 cr Infina gain.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (consolidated)', 'Street (standalone bank)', 'Source'], wide: [3], rows: [
      cmpRow('FY27E profit (₹ cr)', '{{F.pat.0|num}}', `${n0(SE.icicidirectPatSa.FY27E)}-${n0(SE.plPatSa.FY27E)}`, 'ICICI Direct; Prabhudas Lilladher (19-Jul-2026)'),
      cmpRow('FY28E profit (₹ cr)', '{{F.pat.1|num}}', `${n0(SE.icicidirectPatSa.FY28E)}-${n0(SE.plPatSa.FY28E)}`, 'ICICI Direct; Prabhudas Lilladher'),
      cmpRow('FY28E book / adjusted book per share (₹)', '{{F.bvps.1|n1}} (group book)', `${SE.icicidirectAbv.FY28E}-${SE.plAbv.FY28E} (bank ABV)`, 'ICICI Direct; Prabhudas Lilladher'),
      cmpRow('FY27E ROE (%)', '{{F.roe.0|pct}} (group)', `${SE.mosl.FY27ERoE} (bank)`, 'Motilal Oswal (19-Jul-2026)'),
    ], source: 'Broker notes as cited; brokers publish standalone bank estimates, we model the group. No consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: `**Where we differ:** the street forecasts the bank, we forecast the group, so the numbers are not directly comparable. A like-for-like check: our standalone-equivalent book at Mar-28E is {{F.bvps.1|n1}} × ${n1(X.R_SA * 100)}% ≈ ₹${n1(X.F.bvps[1] * X.R_SA)}, close to the brokers' ₹${SE.icicidirectAbv.FY28E}-${SE.plAbv.FY28E} bank ABV (which also deducts net NPA, ~₹1.4 a share). Our group profit growth in FY27E (+16% on FY26 excluding the Infina gain) is at the low end of the brokers' bank profit growth (+16% ICICI Direct, +28% PL).` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: nine Buys, Adds or Accumulates and one Market Perform; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: 'After Q1FY27 (18-Jul-2026) the street stayed positive even though the stock fell ~3.5% on the day (Outlook Business, 20-Jul-2026). Motilal Oswal (₹470), ICICI Direct (₹475) and Prabhudas Lilladher (₹480) value the bank at ~2.0x FY28E adjusted book plus the subsidiaries; Emkay is lower (Add, ₹430, 1.6x Jun-28E). Jefferies (₹460) called the next CEO "an important catalyst"; Bernstein stayed at Market Perform.' },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ...CR.map(c => [c.arg, `${c.who} (${c.published})`, { 'ICICI Direct': 'Agree: we keep NII per rupee of advances drifting down and CASA flat.', 'Emkay, Jefferies': 'Agree: it is our main catalyst, and in our bear case.', 'Prabhudas Lilladher': 'Agree: not in our base numbers; it would cut book by <2%.' }[c.who] || '–']),
      ['ROE expansion to ~13% by FY28 justifies 2x bank book', 'Motilal Oswal, PL', 'Not in our numbers (group ROE ~11.6%); we use 1.9x core book.'],
    ], source: 'Broker notes, Jul-2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
