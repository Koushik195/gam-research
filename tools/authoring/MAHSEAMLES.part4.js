// Maharashtra Seamless report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./MAHSEAMLES.ctx');
const { C, D, F, A, b, Q1, n0, n1, n2, oiTreasury, oiOther, oiTtm, trOpen, AS } = X;
const G = C.guidance, OH = D.ownership, OI = C.otherIncomeFy26, MG = C.management, CT = C.contingent, rup = s => String(s).replace(/Rs ?/g, '₹');
const oiOneOff = OI.prefRedemptionGain, oiFy26Ex = OI.total - oiOneOff;

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue −5%, operating EBITDA +8%, and ₹174 cr of other income that lifted profit 16%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated unless stated)', head: ['', 'Q1FY27', 'Q1FY26', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), '1,145', '−5%; seamless volume 96 kt (103 kt) after a gas-supply disruption at the Telangana plant in April'],
      ['Operating EBITDA (excl. other income)', n0(Q1.screenerEbitda), '165', '16.4% margin (14.4%); company figure, standalone, ₹184 cr (₹169 cr)'],
      ['Seamless EBITDA per tonne (₹)', n0(Q1.seamlessEbitdaPerT), '12,278', 'Richer oil-sector and export mix; exports ~22% of dispatches'],
      ['Other income', n0(Q1.otherIncomeScreener), '160', 'Mostly fair-value gains on mutual funds; it was −₹51 cr in Q4FY26'],
      ['Profit before tax', n0(Q1.pbtConsol), '300', 'Other income was 54% of it'],
      ['Net profit', n0(Q1.patConsol), '230', `+16%; EPS ₹${n2(Q1.eps)}; tax rate 17% (23%)`],
      ['Order book', '1,709 (31-Jul-2026)', '1,149 (25-Jul-2025)', 'ONGC and Oil India ₹714 cr; exports ~₹340 cr'],
      ['Treasury (standalone)', n0(C.treasury.jun26.total), '–', `₹${n0(C.treasury.mar26.total)} cr at Mar-2026; borrowings ₹${C.treasury.jun26.grossDebt} cr`],
    ], source: 'Q1FY27 presentation (7-Aug-2026) and call (8-Aug-2026); Q1FY26 presentation (30-Jul-2025); Screener.in (consolidated)' } },
    { exhibit: { type: 'table', title: 'What management has said (29-Jan and 8-Aug-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['FY27 volumes', rup(G.volumes), '425 kt of seamless in FY27E; revenue ₹{{F.sales.0|num}} cr'],
      ['Margins', rup(G.margins), 'Operating margin {{F.ebitdaMargin.0|pct}} in FY27E, about ₹14,500 a tonne on seamless'],
      ['Capex', rup(G.capex), 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr; we do not model the extra working capital separately'],
      ['Cash', rup(G.cash), 'No acquisition or buyback in our numbers; payout {{as.payout.0|pct}} to {{as.payout.2|pct}}'],
      ['Import duty', rup(G.antiDumping), 'We assume it is renewed in a similar form; a lapse is in the bear case'],
      ['Premium connections', rup(G.premiumConnections), 'Small: inside the pipes line'],
      ['Demerger', '"The scheme has been withdrawn" (8-Aug-2026)', 'We value one company'],
    ], source: 'Q3FY26 call (29-Jan-2026); Q1FY27 presentation and call (7/8-Aug-2026)' } },
    { callout: '**So what:** the operating business had a good quarter on mix, and the order book points to another in Q2FY27. But over half of the quarter\'s pre-tax profit was market gains on the fund portfolio, which reversed as recently as Q4FY26. Reported EPS of ₹19.88 is not a run-rate.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Cash conversion is good; 41% of FY26 pre-tax profit was other income, most of it unrealised',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹912 cr (FY23), ₹1,041 cr (FY24), ₹610 cr (FY25), ₹933 cr (FY26) against operating EBITDA of ₹1,011 cr, ₹1,199 cr, ₹908 cr and ₹669 cr (Screener). FY26 was helped by lower inventory`, 'Green'],
      ['Other income', `₹${n0(OI.total)} cr in FY26 (₹197 cr in FY25): fair-value gains on mutual funds ₹${n0(OI.mutualFundFairValue)} cr, interest ₹${n0(OI.interest)} cr, profit on sale of investments ₹${n0(OI.profitOnSaleOfInvestments)} cr, a one-off ₹${n0(oiOneOff)} cr gain when the Singapore subsidiary redeemed preference shares, other ₹${n0(OI.nonOperating + OI.deferredIncome + OI.rent)} cr. 41% of pre-tax profit`, 'Amber'],
      ['Quarterly swings', 'Other income by quarter in FY26: ₹160 cr, ₹76 cr, ₹200 cr, −₹51 cr; ₹174 cr in Q1FY27. Reported profit follows equity and gold markets', 'Amber'],
      ['Tax', 'FY22 profit carried a tax credit from the United Seamless Tubulaar merger (tax rate −35%). FY23-FY26 tax rates 17-25%; unrealised fund gains carry deferred tax only', 'Green'],
      ['Past write-offs', 'Exceptional losses of ₹201 cr (FY19), ₹229 cr (FY20) and ₹175 cr (FY21) on Screener; the Annual Report says overseas investments "had already been diminished earlier"', 'Amber (history)'],
      ['Associate', 'Jindal Pipes (Singapore), 30%: share of loss ₹13.60 cr in FY26; a further ₹31.74 cr of loss "not considered in consolidation"; carrying value ₹40.30 cr', 'Amber'],
      ['Working capital', `Inventory ${A.inventoryDays[b]} days, receivables ${A.debtorDays[b]} days, payables ${A.payableDays[b]} days (FY26, Screener); billets bought against orders`, 'Green'],
      ['Contingent items', `Income-tax demands under appeal ₹${n0(CT.incomeTaxUnderAppeal)} cr; bank guarantees ₹${n0(CT.bankGuarantees)} cr; letters of credit ₹${n0(CT.lettersOfCredit)} cr; no corporate guarantees since Mar-2024`, 'Green'],
      ['Audit', 'Unmodified opinion (Kanodia Sanyal & Associates); related-party transactions are a key audit matter', 'Amber'],
    ], source: 'Annual Report FY26 (notes 2.28-2.31, 2.38; Form AOC-1; auditors\' report); Screener.in' } },
    { callout: `**Accounting flag: AMBER.** Operating profit turns into cash and the audit is clean. The issue is what reported profit contains: FY26 EPS of ₹52.34 includes ₹${n0(OI.total)} cr of other income, of which ₹${n0(OI.mutualFundFairValue)} cr is unrealised fund gains and ₹${n0(oiOneOff)} cr a one-off. We forecast treasury income at a normal yield on the opening balance, not at FY26's market gains, and value the business on operating EBITDA.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the D.P. Jindal family and its holding companies) held ${n2(OH.categories.promoters)}%, foreign institutions ${n2(OH.categories.fii)}%, domestic institutions ${n2(OH.categories.dii)}% and the public ${n2(OH.categories.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${rup(OH.history)} The Annual Report shows the percentages only; we have not seen the underlying acquisition disclosures, so we do not say how the stake was raised.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Promoter-group holders (% of equity, 31-Mar-2026)', head: ['Holder', '%'], rows: OH.promoterEntities.map(e => [e[0], n2(e[1])]), source: OH.src } },
  { p: `Institutions named in the Q1FY27 presentation include ${OH.institutions.slice(0, 6).join(', ')}. The free float is under 30%, so the share is thinly held by funds and can move sharply on small flows.` },
] });

const VERD = { 'Cash hoarding': ['Poor', 'Cash earns fund returns for a pipe-company shareholder; no buyback or special dividend.'], 'Treasury opacity': ['Poor', 'Investors cannot tell how much of 39% of market value is in equities.'], 'Demerger reversal': ['Poor', 'A three-way split was approved and dropped in under three months.'], Disclosure: ['Poor', 'Thin access to promoters and the CFO.'], 'Related parties': ['Moderate', 'Small against ₹4,674 cr of revenue, but the auditors single them out.'], Positives: ['Good', 'No sign of cash leaving for group companies today.'] };
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A clean audit and no leakage we can see, but a growing cash pile run without explanation',
  blocks: [
    { p: `Chairman: ${MG.chair}. ${MG.md}. ${MG.jmd}. ${MG.cfo}. Auditor: ${MG.auditor}. ${MG.board}. Credit rating: ${MG.rating}. ${MG.ir}.` },
    { verdicts: D.governance.points.map(([a, e0]) => [a, (VERD[a] || ['Moderate', ''])[0], rup(e0), (VERD[a] || ['', ''])[1]]).concat([
      ['Pay', 'Good', 'MD ₹5.76 cr and joint MD ₹4.08 cr in FY26, unchanged on the year: under 1.5% of profit together', 'Modest for the size.'],
      ['Capital-allocation record', 'Moderate', 'Bought United Seamless Tubulaar out of bankruptcy for ₹477 cr (now ₹100-200 cr of EBITDA a year, management); earlier overseas rig and mining investments were written down', 'One good deal, several bad ones; ₹3,848 cr now waits for the next.'],
    ]), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: D.governance.src },
    { exhibit: { type: 'table', title: 'Related-party items (FY26)', head: ['Party', 'What the Annual Report shows', 'Source'], wide: [1], rows: C.relatedParties.items.map(r => [r[0], rup(r[1]), r[2].replace('ar26', 'AR FY26').replace('icra', 'ICRA 18-Aug-2026')]), source: `Annual Report FY26. ${C.relatedParties.kam}` } },
    { callout: '**Governance flag: AMBER.** We found no pledge, no loan to an unrelated party, no corporate guarantee and no audit qualification, and the promoter group has raised its holding. Against that: 39% of the company\'s market value is in funds whose mix management will not disclose, the payout is under 20%, a demerger was approved and withdrawn without an explanation on the call, and no promoter or CFO spoke on either call we read. Minority holders are along for the ride.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; operating profit grows, other income normalises',
  blocks: [
    { p: 'Revenue {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr; interest ₹{{as.interest.0|num}} cr a year; tax {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}} of pre-tax profit; capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr.' },
    { exhibit: { type: 'table', title: 'How we forecast other income (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Opening net treasury', '2,936', ...trOpen.map(n0)],
      ['Yield assumed on it', `${n1((OI.total - OI.nonOperating - OI.deferredIncome - OI.rent - oiOneOff) / 2936 * 100)}% (actual, excl. one-off)`, ...AS.treasuryYield.map(y => `${n1(y)}%`)],
      ['Treasury income', n0(OI.total - OI.nonOperating - OI.deferredIncome - OI.rent - oiOneOff), ...oiTreasury.map(n0)],
      ['Other non-operating income', n0(OI.nonOperating + OI.deferredIncome + OI.rent), ...oiOther.map(n0)],
      ['One-off (preference-share redemption)', n0(oiOneOff), '–', '–', '–'],
      { hl: true, cells: ['**Other income**', `**${n0(OI.total)}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: `Annual Report FY26 note 2.29; GAM Research. FY26 other income is ₹${n0(OI.total)} cr in the Annual Report and ₹383 cr on Screener, which our model history uses. Trailing four quarters to Jun-2026: ₹${n0(oiTtm)} cr. FY27E uses a 9.9% yield because Q1 alone delivered ₹174 cr; from FY28E we use 7.5%, a blend of bond yields and long-run fund returns.` } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash and investments (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. FY22 profit includes a tax credit (tax rate −35%).' } },
    { callout: '**No street comparison.** We found no broker estimates dated on or before 30-Sep-2026 that we could verify (see "The street"). Our FY27E EPS of ₹{{F.eps.0|n2}} is above FY26\'s ₹52.34 because operating EBITDA recovers to ₹{{F.ebitda.0|num}} cr and Q1 treasury gains were large; FY28E dips to ₹{{F.eps.1|n2}} as the yield normalises and the tax rate rises. Every 1pp of operating margin is ~₹50 cr of EBITDA, ~₹2.9 of EPS and ~₹23 a share at our multiple.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
