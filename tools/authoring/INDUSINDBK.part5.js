// IndusInd Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./INDUSINDBK.ctx');
const { C, D, F, GV, n0, n1, n2, pc, price, ST, CONS, tpHi, tpLo, tpMed } = X;
const OW = D.ownership;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoter group held ${OW.promoters}% (${OW.promoterDetail}); foreign investors ${OW.fiis}%, domestic institutions ${OW.diis}% and the public ${OW.public}%. The crisis changed who owns the bank: foreign investors held 42.5% in Dec-2023 and 24.7% in Dec-2024, before the disclosure, and 29.2% by Jun-2026; domestic institutions rose from 26.2% to 41.9%. Retail shareholders nearly doubled to 7.7 lakh in Mar-2025 as the price fell, and were 5.7 lakh in Jun-2026. The promoter stake has been 15.8% since Mar-2025 (16.4% in Mar-2024), with the share count unchanged; we have not seen a disclosure of promoter sales and do not describe the change as one.` },
    ...base.blocks,
    { callout: '**Gap:** named holders above 1% other than the promoter group were not captured from the Jun-2026 pattern. The bank left the Nifty 50 on 30-Sep-2025, which removed index-fund demand.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a new CEO and chairman, but a fraud finding, an SFIO investigation and SEBI proceedings still in the background',
  blocks: [
    { p: `**What happened (as worded in the filings).** ${GV.disclosure10Mar25.text} ${GV.external15Apr25.text} ${GV.exits.text} ${GV.fraudConclusion.text}` },
    { p: `**Regulators.** ${GV.regulators.text} We use only the annual report's wording: the names, the amounts and the status of these proceedings at 30-Sep-2026 are not in our sources (gap), and no finding against any individual is established by them; the SEBI order is interim.` },
    { p: '**New management.** Rajiv Anand has been MD & CEO since 25-Aug-2025 (term to 24-Aug-2028); Arijit Basu became part-time chairman on 31-Jan-2026; Viral Damania is CFO, and Jagdeep Mallareddy and Ganesh Sankaran were proposed as executive directors at the Aug-2026 AGM. In FY26 the bank hired a new head of retail banking, head of global markets, chief risk officer and chief information officer (Q4FY26 presentation). The board-appointed project group reports the control fixes as implemented.' },
    { verdicts: [
      ['Integrity of reported numbers', 'Weak', 'Derivative, manual-entry and MFI-income discrepancies of ₹3,401 cr in total, concluded as fraud against the bank (AR FY26 note 21.1).', 'The central issue; fixed in the accounts, not yet proven over time.'],
      ['Regulatory and legal matters', 'Weak', 'SFIO investigation under section 212 of the Companies Act; SEBI interim order on insider trading by certain officers (AR FY26 secretarial audit).', 'Outcomes open; could bring penalties or more disclosures.'],
      ['Management and succession', 'Moderate', 'CEO and deputy CEO resigned (Apr-2025) and were suspended (Jun-2025); RBI-approved Committee of Executives for four months; outside CEO and new chairman; senior team rebuilt.', 'Credible new team; the old one\'s exit was forced.'],
      ['Audit and controls', 'Moderate', 'FY26 unmodified opinion with emphasis of matter; KAM on management override of controls; audit trail enabled only from Jun-2025.', 'Improving; one more clean audit needed.'],
      ['Promoter', 'Moderate', GV.promoter.text, 'Stable stake; no promoter role in the findings in our sources.'],
      ['Disclosure', 'Moderate', 'Detailed quarterly NPA movement, segment slippages and margin bridges; the book value per share reported by the bank does not reconcile to the balance sheet in the presentation.', 'Better since the new team; still gaps.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: RED)', source: 'Annual Report FY26 (5-Aug-2026); Q4FY26 and Q1FY27 presentations and calls; Business Today (15-Apr-2025)' },
    { callout: '**Our view (Governance RED):** the new board and management have done what we would want (outside CEO, new chairman, accountability process, written-off numbers), and we expect the flag to move to AMBER once the SFIO and SEBI matters are resolved and a second clean audit is in. As of 30-Sep-2026 two findings stand: senior management overrode key controls (auditors), and the bank itself concluded the discrepancies were fraud. That is RED.' },
  ],
};

const J = CONS.jm, I = CONS.idirect;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit back to ~₹5,800 cr by FY28E, close to the street',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' }, { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. The engine\'s cost-to-income leaves other income out of income, so we do not show it here; the reported basis is in the ROA tree chapter.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      ['FY27E / FY28E EPS (₹)', '{{F.eps.0|n2}} / {{F.eps.1|n2}}', `${n2(J.eps27)} / ${n2(J.eps28)}`, 'JM Financial (22-Jul-2026)'],
      ['FY27E / FY28E net profit (₹ cr)', '{{F.pat.0|num}} / {{F.pat.1|num}}', `${n0(I.pat27)} / ${n0(I.pat28)}`, 'ICICI Securities (3-Aug-2026)'],
      ['FY27E / FY28E book per share (₹)', '{{F.bvps.0|n1}} / {{F.bvps.1|n1}}', `${n1(J.bv27)} / ${n1(J.bv28)}`, 'JM Financial'],
      ['ROA FY27E / FY28E (%)', '{{F.roa.0|pct}} / {{F.roa.1|pct}}', `${J.roa27} / ${J.roa28} (JM); ${I.roa27} / ${I.roa28} (ICICI Sec.)`, 'JM Financial; ICICI Securities'],
      ['Advances growth FY27E / FY28E', '{{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}}', `${J.loanGrowth27}% / ${J.loanGrowth28}%`, 'JM Financial'],
    ], source: 'Broker notes, 22-Jul to 3-Aug-2026. No consensus dated on or before 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** our profit sits between ICICI Securities and JM Financial; we assume slower loan growth than JM (12% vs 14.6% in FY27E). Book per share is in line. The difference with the street is the multiple, not the earnings.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `After Q1FY27 (22-Jul-2026) the stock fell ~6% intraday to ₹1,002.50 despite the profit beat, as brokers focused on NIM (Business Today). Bears: Macquarie Underperform ₹625, JPMorgan Underweight ₹820. Middle: ICICI Securities Hold ₹1,050 (~1.1x FY28E book), Equirus ₹1,055 (1.1x FY28E ABV), Ashika ₹1,082, Motilal Oswal Neutral ₹1,125, JM Financial Add ₹1,130 (1.2x FY28E book). Bulls: Nuvama Buy ₹1,250 (1.5x Jun-28E ABV) and Jefferies Buy ₹1,250 (1.3x Sep-28E book, reiterated 29-Sep-2026). The median of these ${ST.length} targets is ₹${n0(tpMed)}, ${pc((tpMed / price - 1) * 100)} above the 30-Sep close of ₹${n1(price)}. The stock slipped below ₹900 intraday on 29-Sep-2026 (Business Today).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['NIM keeps falling as growth comes from wholesale; the ROA goal takes longer', 'Macquarie, JPMorgan', 'Plausible; our FY27E ROA is {{F.roa.0|pct}}.'],
      ['The clean-up is done; liability franchise and ROA drive a re-rating over 2-3 years', 'Jefferies, Nuvama', 'Agree on direction; the multiple should follow proof, not precede it.'],
      ['Recovery priced in after the July rally; FY28E ROE ~9% below peers', 'JM Financial, ICICI Securities, Ashika', 'Agree: this is why we would underwrite ~1.1x book, not the rule\'s multiple.'],
      ['Bancassurance commission cuts and ECL are profit and capital risks', 'Jefferies', 'Real: a 30% fall in bancassurance fees would cut profit ~5% (Jefferies); ECL ~₹34-51 a share of book.'],
    ], source: 'Business Today (23-Jul-2026, 29-Sep-2026), Republic (23-Jul-2026), Trade Brains (23-Jul-2026), JM Financial (22-Jul-2026), ICICI Securities (3-Aug-2026); GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
