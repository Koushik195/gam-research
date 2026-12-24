// Karur Vysya Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./KARURVYSYA.ctx');
const { C, D, F, n0, n1, pc, price, ST, CONS, SE, tpHi, tpLo, tpMed, tpMean } = X;
const OW = D.ownership, GV = C.governance;
const dv = (a, b) => pc((a / b - 1) * 100);

const ownership = base => ({
  ...base,
  blocks: [
    { p: `KVB has no controlling shareholder. In Jun-2026 the founder families' "promoter" group held ${OW.promoters}%, foreign institutions ${OW.fii}%, domestic institutions ${OW.dii}% and the public ${OW.public}% (${n0(OW.shareholders)} shareholders). ${OW.trend} The shift towards domestic funds is a sector-wide pattern in 2024-26; we have not read the named-holder list for Jun-2026 (gap) and do not infer who bought or sold.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['Holder', 'Dec-2023', 'Jun-2025', 'Jun-2026'], rows: [
      ['Promoter group', '2.22', '2.10', `${OW.promoters}`], ['Foreign institutions', '15.61', '15.41', `${OW.fii}`], ['Domestic institutions', '35.16', '39.47', `${OW.dii}`], ['Public', '47.00', '43.00', `${OW.public}`],
    ], source: 'BSE shareholding pattern via Screener.in (quarterly filings to Jun-2026)' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: no controlling owner, one small RBI penalty, a CEO handover ahead',
  blocks: [
    { p: 'B. Ramesh Babu has been MD & CEO through the turnaround (GNPA from 7.8% in FY21 to 0.74%); the team includes an Executive Director (Sankar Balabhadrapatruni), a COO (M. S. Chandrasekaran) and a CFO (R. Ramshankar). On the Q4FY26 call the CEO said he wished to step down within about two years (as an analyst recalled on the Q1FY27 call, where the CEO said the board "is already abreast of this"). No successor had been named by 30-Sep-2026. We have not read the FY26 annual report (board composition, related parties, auditor\'s report: gap).' },
    { verdicts: [
      ['Ownership and board', 'Strong', `${GV.promoter}`, 'No controlling shareholder to extract value; also no anchor owner'],
      ['Succession', 'Moderate', 'CEO plans to leave within ~2 years; board aware, no successor named by 30-Sep-2026', 'The turnaround is tied to the current team: execution risk'],
      ['Regulatory record', 'Good', 'One RBI penalty found in 2024-26: ₹8.30 lakh (order 4-Feb-2025) on the loan-component rule for working-capital limits', 'Small and procedural'],
      ['Guidance reliability', 'Good', 'Q1FY27 ahead of the FY27 guide on NIM (4.26% vs 3.7-3.8%) and ROA (2.11% vs 1.7-1.8%)', 'Conservative guide; delivered so far'],
      ['Capital allocation', 'Good', 'Share capital ₹160 cr (FY19) to ₹161 cr (FY25) before the 1:5 bonus: no equity raised in the cycle; payout ~10-13%', 'Growth funded from profit'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Company calls and presentations (May-Jul 2026); RBI press release (7-Feb-2025); Screener.in' },
    { callout: `**Our view:** governance is GREEN on what we could check: no controlling shareholder, a clean regulatory record bar one small penalty and conservative guidance that has been beaten. The open item is CEO succession. ${GV.auditor}` },
  ],
};

const pl = SE.pl, bob = SE.bob;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(F.epsGrowth[0])}% in FY27E, then ~8-10% a year; ROE falls to ~16%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ avg advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Per-share figures bonus-adjusted (1:5, Aug-2025).' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Prabhudas Lilladher (21-Jul)', 'BOB Capital Markets (8-May)'], rows: [
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(pl.pat.FY27E), n0(bob.pat.FY27E)], ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(pl.pat.FY28E), n0(bob.pat.FY28E)],
      ['FY27E NII (₹ cr)', '{{F.nii.0|num}}', n0(pl.nii.FY27E), n0(bob.nii.FY27E)], ['FY28E NII (₹ cr)', '{{F.nii.1|num}}', n0(pl.nii.FY28E), n0(bob.nii.FY28E)],
      ['FY27E / FY28E EPS (₹)', '{{F.eps.0|n1}} / {{F.eps.1|n1}}', `${n1(pl.eps.FY27E)} / ${n1(pl.eps.FY28E)}`, `${n1(bob.eps.FY27E)} / ${n1(bob.eps.FY28E)}`],
      ['FY28E book / adj. book per share (₹)', '{{F.bvps.1|n1}}', `${n1(pl.bvps.FY28E)} / ${n1(pl.abv.FY28E)}`, '–'],
      ['FY27E / FY28E ROE (%)', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', `${n1(pl.roe.FY27E)}% / ${n1(pl.roe.FY28E)}%`, `${n1(bob.roe.FY27E)}% / ${n1(bob.roe.FY28E)}%`],
      ['Loan growth FY27E / FY28E (%)', '{{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}}', `${pl.loanGrowth.FY27E}% / ${pl.loanGrowth.FY28E}%`, '–'],
    ], source: 'Prabhudas Lilladher (21-Jul-2026, p1 and p9); BOB Capital Markets (8-May-2026, p1, before Q1FY27). No dated consensus EPS was available to us (gap).' } },
    { callout: `**Where we differ:** our FY27E profit is ${dv(F.pat[0], pl.pat.FY27E)} vs PL and ${dv(F.pat[0], bob.pat.FY27E)} vs BOB Capital; FY28E is ${dv(F.pat[1], pl.pat.FY28E)} vs PL and ${dv(F.pat[1], bob.pat.FY28E)} vs BOB. NII is close to PL's; the gap is other income (we fade write-off recoveries) and credit cost (we add ECL from FY28). Like the brokers, we assume no equity raise.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: unanimously Buy, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `We could date ${ST.length} targets standing on 30-Sep-2026, all Buy: after Q1FY27 (21-Jul-2026), Prabhudas Lilladher (₹345, 1.7x FY28E adjusted book), Nuvama (₹360, 1.8x Jun-28E adjusted book) and ICICI Securities (₹400; method not seen); BOB Capital Markets after Q4FY26 (₹362, 1.8x Mar-28E adjusted book) and Emkay after Q3FY26 (₹390, 2.0x FY28E adjusted book). The median is ₹${n0(tpMed)} (${pc((tpMed / price - 1) * 100)} vs the 30-Sep price), the mean ₹${n1(tpMean)}. Two older pre-bonus targets (Anand Rathi, Axis Direct, Jul-2025) are more than a year old and not counted. ${CONS.source}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Recoveries are 15-20% of profit and will fade', 'Analyst on the Q1FY27 call', 'Agree: we grow other income slower than loans.'],
      ['NIM is well above the 3.7-3.8% guide', 'Management, PL', 'Agree: we model NII ÷ advances down ~30bp over FY27-29E.'],
      ['Concentration in gold and Tamil Nadu MSMEs', 'GAM', 'A risk, not yet a problem: gold SMA 30+ 0.06%.'],
      ['CASA falling; term deposits fund growth', 'PL', 'Agree: cost of funds held flat despite rate cuts.'],
      ['A differentiated franchise deserves 1.7-2.0x adjusted book', 'All five brokers', 'On ROE alone, yes (justified P/B ~1.8x); our rule anchors on KVB\'s own 5-year history, which is lower.'],
    ], source: 'Broker notes and press, Feb-Jul 2026; Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
