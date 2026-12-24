// Yes Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./YESBANK.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, tpMed, tpHi, tpLo, JM, IC, ciF, ppopF, SM } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `Yes Bank has had no promoter since the 2020 reconstruction. At Jun-2026 foreign investors held ${OW.fii}% (SMBC's 24.9% and Advent's Verventa Holdings' 8.5% are counted as foreign), domestic institutions ${OW.dii}% (SBI ~10.8%) and the public ${OW.public}%, spread across ~58 lakh shareholders, one of the largest retail bases in the market. A year earlier, before SMBC, domestic institutions held ${OW.prior.dii}% and foreign investors ${OW.prior.fii}%: the swing is SMBC buying from SBI and the other banks. SBI's three-year floor of 26% under the scheme ended in 2023.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Named holders, 30-Jun-2026 (%)', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, v]) => [h, n1(v)]), source: 'Q1FY27 presentation PDF p25 (shareholding as of 30-Jun-2026; pie labels matched to values by us); Screener.in categories; CARE (30-Jun-2026)' } },
    { callout: '**So what:** three large holders (SMBC, SBI, Advent) own ~44%. SBI and Advent are financial holders whose exits are a known overhang (we found no statement of intent from either by 30-Sep-2026); SMBC has a pre-emptive right in new issues and cannot go above 24.99% without fresh RBI approval and an open offer.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: professionally run since 2020, with legacy legal and regulatory items',
  blocks: [
    { p: `The bank has been run by SBI-trained management since the rescue: Prashant Kumar (2020 to 5-Apr-2026) and, from 6-Apr-2026, Vinay M. Tonse, a former SBI managing director (RBI approval of 3-Feb-2026; term to 5-Apr-2029). Executive directors Rajan Pental (retail) and Manish Jain (wholesale) and CFO Niranjan Banodkar complete the team. SMBC has two non-executive nominee directors and SBI one. Since 2024 the RBI has imposed three small monetary penalties (table); each order says it is without prejudice to other action. The AT1 bond case is the largest open legal item.` },
    { exhibit: { type: 'table', title: 'RBI penalties since 2024 (as worded by the RBI)', head: ['Date', 'Amount', 'What the RBI said'], wide: [2], rows: GV.rbiPenalties.map(([d, a, w]) => [d, a, `"${w}"`]), source: 'RBI press releases 2024-2025/384 (27-May-2024), 2025-2026/355 (16-May-2025), 2026-2027/229 (8-May-2026)' } },
    { verdicts: [
      ['Ownership', 'Moderate', 'No promoter; SMBC 24.9% anchor with board seats; SBI 10.8%, Advent 8.5%.', 'No single owner accountable; no open offer ever owed to minorities.'],
      ['Regulatory history', 'Weak', '2020 moratorium and reconstruction; three RBI penalties since 2024 (₹29.6-91 lakh).', 'Penalties are small; the 2020 failure still shapes trust and funding costs.'],
      ['Legal', 'Watch', 'AT1 write-down (₹8,415 cr) before the Supreme Court; judgment reserved since 26-Feb-2026.', 'CARE: 2.5-3 points of CET1 if adverse; the bank expects no material impact.'],
      ['Management', 'Moderate-Strong', 'Delivered the "1% ROA exit for FY26" it promised; new CEO from SBI in Apr-2026.', 'Credible on clean-up; margin delivery unproven.'],
      ['Disclosure', 'Strong', 'Segment NPAs, SR gains, RIDF balances, normalised ratios, quarterly KPIs.', 'Above average for a mid-size bank.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'RBI press releases; Business Today (4-Feb-2026); Free Press Journal (6-Apr-2026); Outlook Business (20-Apr-2026); CARE (30-Jun-2026); Q1FY27 presentation and call' },
    { callout: '**Our view: AMBER.** The bank is run conservatively and discloses well, and SMBC adds oversight. But the AT1 case is unresolved, regulatory penalties keep recurring (small ones), and without a controlling owner there is no one to backstop the minority shareholder except the market.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +22% a year to FY29E, close to the street; ROE reaches ~10%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in; GAM estimates. Pre-provision profit (NII + other income − opex): ₹${n0(ppopF[0])} / ${n0(ppopF[1])} / ${n0(ppopF[2])} cr FY27-29E; cost-to-income ${n1(ciF[0])}% / ${n1(ciF[1])}% / ${n1(ciF[2])}%.` } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', `JM Financial (${X.shortDate(JM.date)})`, `ICICI Securities (${X.shortDate(IC.date)})`], rows: [
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(JM.pat27), n0(IC.pat27)],
      ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(JM.pat28), n0(IC.pat28)],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n2(JM.eps28), n2(IC.eps28)],
      ['FY28E book per share (₹)', '{{F.bvps.1|n1}}', n1(JM.bv28), `${n1(IC.abv28)} (adjusted)`],
      ['FY28E ROA / ROE (%)', '{{F.roa.1|pct}} / {{F.roe.1|pct}}', `${n1(JM.roa28)} / ${n1(JM.roe28)}`, `${n1(IC.roa28)} / ${n1(IC.roe28)}`],
      ['Loan growth FY27E / FY28E (%)', '{{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}}', `${JM.loanGr27} / ${JM.loanGr28}`, '–'],
    ], source: 'JM Financial Q1FY27 note (19-Jul-2026); ICICI Securities Q4FY26 note (19-Apr-2026, before Q1). No dated consensus table was available (gap).' } },
    { callout: '**Where we differ:** hardly on earnings. Our FY28E profit and book are within a few percent of JM Financial and ICICI Securities. The disagreement is entirely about the multiple: the street pays ~1.1x book for ~9% ROE; the house rule pays the mid-size banks\' re-rated multiple.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Sell, targets ₹${n1(tpLo)}-${n1(tpHi)}, median ₹${n1(tpMed)}`,
  blocks: [
    { p: `After Q1FY27 the street stayed negative. Business Today, citing Bloomberg on 20-Jul-2026, counted 8 Sell/Reduce/Underweight, 2 Hold/Neutral and 2 Buy ratings. JM Financial upgraded to Reduce (₹22, 1.1x FY28E book), noting better core profitability but fewer security-receipt recoveries; Nomura stayed Neutral (₹23, 1.1x Mar-28 book), saying the positives were "mostly priced in"; Nuvama kept Reduce (₹22) on weak core profitability; Goldman Sachs initiated with Sell (₹22) in August on ROA normalisation. The Buy calls (Axis Capital ₹28, Ajcon Global ₹28.5) bet on the clean-up turning into core earnings. The median target of ₹${n1(tpMed)} is ${pc((tpMed / price - 1) * 100)} from the 30-Sep close of ₹${n1(price)}. No broker we found values the stock on SMBC's ₹${SM.price} deal price.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ...D.critiques.map(([a, w]) => [a, w, a.startsWith('Core') ? 'Agree: our ROE stays below the cost of equity to FY29E.' : a.startsWith('Positives') ? 'Agree on the street\'s multiple; the house rule disagrees (see valuation).' : a.startsWith('Security') ? 'Agree: we raise credit cost from 0.35% to {{F.creditCost.2|pct}}.' : a.startsWith('Loan') ? 'Agree: we hold growth at 15-16% and the yield flat.' : 'Agree: shown as a risk; not knowable at 30-Sep-2026.']),
      ['SMBC will turn Yes Bank into a quality franchise', 'Ajcon Global; bull case', 'Possible over years; we pay for it only in the bull case.'],
    ], source: 'Broker notes and press roundups (19-Jul to 21-Aug 2026); Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
