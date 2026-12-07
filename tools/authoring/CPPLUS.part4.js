// Aditya Infotech report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./CPPLUS.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, pc, ttmOI, epsCagr, mosl, LINES } = X;
const G = C.guidance, RP = C.relatedParty, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +89.5%, profit 4.3x; margins eased as cheap inventory ran out',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, 'CP PLUS 87% of revenue; IP 79% of the CP PLUS portfolio'],
      ['Gross margin', `${n1(Q1.grossMargin)}%`, '+810bp', 'Q4FY26 31.8%: lower as low-cost inventory was used up and DDR/SoC prices rose'],
      ['EBITDA (company basis, incl. other income)', n1(Q1.ebitdaCo), '+220%', `Margin ${n1(Q1.ebitdaCoMargin)}%; Screener operating basis ₹204 cr (14.5%)`],
      ['Finance cost / depreciation', `${n1(Q1.interest)} / ${n1(Q1.dep)}`, '', 'Interest −59% after the IPO repayment'],
      ['Net profit', n1(Q1.pat), `+${n1(Q1.patYoY)}%`, `Tax ${n1(Q1.tax / Q1.pbt * 100)}%; EPS ₹${n2(Q1.eps)}`],
      ['Working capital', `${Q1.ccc} days`, '−7 days', `Inventory ${Q1.invDays}, debtors ${Q1.debtorDays}, creditors ${Q1.creditorDays} days (annualised); debt/equity ${Q1.de}`],
    ], source: 'Q1FY27 presentation (12-Aug-2026) and call (13-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'What management has said (28-May and 13-Aug-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['FY27', rup(G.fy27), 'Revenue {{F.sales.0|num}} cr (+{{F.salesGrowth.0|pct0}}), above the guided range: Q1 alone was ₹1,402 cr and volume x price guidance implies ~55-60%'],
      ['Margin', 'EBITDA 14-15% (company basis); "a couple of basis points" from each localisation step', 'Operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['Capex', rup(G.capex), 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr incl. the QIP-funded plants'],
      ['Cash use', 'Capex and "selective inorganic growth"; M&A head being hired', 'No acquisitions in our numbers'],
      ['Exports', '"Some action hopefully in this year" (Q4FY26 call)', 'Not in our numbers'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls' } },
    { callout: '**So what:** Q1FY27 confirmed that the FY26 jump was not a one-quarter event: revenue nearly doubled again and the margin held at the guided level. But the margin came down from Q4FY26\'s 18% as cheap inventory ran out, price increases are being passed on gradually, and management chose not to raise guidance until the half-year. The Q2FY27 results (due by mid-November 2026) will show how far price increases keep up with memory costs.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Clean audit, but profit is not yet turning into cash',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', `${rup(C.management.auditor)}; unmodified opinion on FY26`, 'Green'],
      ['FY25 one-off', 'Rs248.6 cr gain on remeasuring the 50% AIL Dixon stake at the buy-out (Rs213.1 cr after deferred tax); disclosed as exceptional; the company reports adjusted profit', 'Green'],
      ['Goodwill', '₹535 cr from the AIL Dixon buy-out (28% of FY26 net worth); tested for impairment annually', 'Amber'],
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b - 1])} cr (FY25) and ₹${n0(A.cfo[b])} cr (FY26) against profit of ₹351 cr and ₹368 cr; inventory +₹233 cr and receivables +₹365 cr in FY26`, 'Red'],
      ['Rebates and returns', 'Contract price ₹4,689 cr less rebates/discounts ₹468 cr = revenue ₹4,221 cr in FY26 (10% of gross; 14% in FY25); refund liabilities for returns ₹27 cr', 'Amber'],
      ['Other income', `₹${n1(FY26.otherIncome)} cr in FY26 (deposit interest ₹11 cr); year to Jun-2026 ~₹${n0(ttmOI)} cr. We add interest on the QIP cash: ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} cr in FY27-28E`, 'Green'],
      ['Forex', 'Imports of chips and components; hedged weekly, 85-100% of exposures covered (Q1FY27 call)', 'Green'],
      ['ESOPs', 'Share-based pay ₹11.8 cr in FY26 (expensed); 5.8 lakh shares allotted under ESOP 2024 in FY26', 'Green'],
    ], source: 'AR FY26 (auditor\'s report; consolidated notes 33, 34, 38, 62; Board\'s report); Screener.in cash flow; Q1FY27 call' } },
    { callout: '**Accounting flag: AMBER.** The accounts are clean and the one big one-off is disclosed and easy to strip out. The concern is cash: two years of record profit produced ₹40 cr of operating cash flow, because inventory and dealer receivables grew as fast as sales. Management expects inventory days to rise again as it buys chips ahead. Our forecasts hold working capital at FY26\'s share of sales (engine), so free cash flow stays modest until FY28E.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the Khemka family) held ${n2(OH.jun26.promoters)}%, foreign institutions ${n2(OH.jun26.fii)}%, Indian institutions ${n2(OH.jun26.dii)}% and the public ${n2(OH.jun26.public)}%, across ${n0(OH.jun26.holders)} holders. The largest named holders at Mar-2026 (Annual Report; the Jun-2026 list is not in our sources): ${OH.mar26Named.map(([nm, p]) => `${nm} ${n2(p)}%`).join(', ')}. ${rup(OH.qip)}` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family company with a strong operator, generous pay and a Dixon director on the board',
  blocks: [
    { p: `Chairman: ${C.management.chairman}. MD: ${C.management.md}. ${C.management.wtd}. ${C.management.strategy}. CFO: ${C.management.cfo}. Company Secretary: ${C.management.cs}. Board: ${C.management.board}.` },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Walker Chandiok (Grant Thornton network); unmodified opinion; Crisil A/Stable (Apr-2026)', 'No red flags in the accounts.'],
      ['Execution', 'Strong', 'Ready for STQC before rivals; capacity 1.5 to 2.5 mn units a month in a year; market share doubled', 'The best-proven asset.'],
      ['Promoter pay', 'Weak', `MD's FY26 pay ₹${n1(RP.mdPayFy26)} cr (₹${n1(RP.mdCommissionFy26)} cr commission), +45%, ${RP.mdToMedian}x the median employee and ~${n1(RP.mdPayFy26 / FY26.pat * 100)}% of net profit`, 'High for a company of this size.'],
      ['Board independence', 'Moderate', 'Four independent directors of eight; three executive directors are family; Dixon\'s MD is a non-executive director', 'Family control is near 75%.'],
      ['Capital allocation', 'Moderate', 'IPO money repaid debt; ₹1,500 cr QIP within 14 months of listing, before the IPO cash was fully spent; M&A head being hired', 'Watch returns on the new plants and any acquisitions.'],
      ['Guidance and disclosure', 'Good', 'FY26 guidance beaten; FY27 guidance raised; quarterly calls with detailed KPIs', 'Credible so far.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report; note 46); Crisil (10-Apr-2026); company calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; close to MOSL in FY27E, below it in FY28E',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (incl. QIP cash interest); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax {{as.taxRate.0|pct}}. EPS is on 12.26 cr post-QIP shares (FY26 pro forma ₹${n2(A.eps[b])}, reported ₹31.24), growing ~${Math.round(epsCagr)}% a year to FY29E.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts, excl. QIP cash)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. Forecast working capital is held at FY26\'s share of sales (engine); the ~₹1,470 cr QIP cash is not in the engine\'s cash line (its interest is in other income).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Motilal Oswal (19-Aug-26)', 'GAM vs MOSL'], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', n0(mosl.sales.FY27E), pc((F.sales[0] / mosl.sales.FY27E - 1) * 100)],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', n0(mosl.sales.FY28E), pc((F.sales[1] / mosl.sales.FY28E - 1) * 100)],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', n1(mosl.eps.FY27E), pc((F.eps[0] / mosl.eps.FY27E - 1) * 100)],
      { hl: true, cells: ['**EPS FY28E (₹)**', '**{{F.eps.1|n2}}**', `**${n1(mosl.eps.FY28E)}**`, `**${pc((F.eps[1] / mosl.eps.FY28E - 1) * 100)}**`] },
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', '16.1%', ''],
    ], source: 'MOSL initiation (19-Aug-2026; pre-QIP share count). ICICI Securities\' May-2026 estimates are not available to us.' } },
    { callout: `**Where we differ.** Our revenue is close to MOSL's in FY27E (₹${n0(LINES.cpplus[0])} cr from CP PLUS) and a little lower in FY28E; the gap in FY28E EPS is mostly margin (we assume {{F.ebitdaMargin.1|pct}} vs MOSL's 16.1%) and our larger share count after the QIP (+3.7%), partly offset by interest on the QIP cash.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
