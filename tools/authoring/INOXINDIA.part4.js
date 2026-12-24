// INOX India report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./INOXINDIA.ctx');
const { C, D, F, n0, n1, n2, pc, Q1, FY26, ST, ttmOI, mncl } = X;
const OH = D.ownership, MG = C.management;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +9%, profit −5%; a freight-hit quarter with a record order intake',
  blocks: [
    { p: `Revenue rose 9% to ₹${n1(Q1.revenue)} cr (total income +8% to ₹${Q1.totalIncome} cr). EBITDA before other income was ~₹${n0(Q1.ebitda)} cr (${Q1.ebitdaMargin}%; Screener ₹76 cr) against 22.4% a year earlier; management's EBITDA including other income was ₹${Q1.ebitdaCompany} cr (${Q1.ebitdaMarginCompany}%), within its 21-24% guidance. Costs rose with new staff at Savli (expenses 76.5% of total income vs 74.9%), depreciation rose to ~₹${n1(Q1.dep)} cr after Savli and the Brazil trailers were capitalised, and exchange gains fell from ₹${Q1.fxGainPrev} cr to ₹${Q1.fxGain} cr. Reported profit fell 5% to ₹${n1(Q1.pat)} cr (EPS ₹${n2(Q1.eps)}); the presentation shows ₹${Q1.patCompany} cr, which we cannot reconcile, so we use the reported figure. Management blamed ₹32-35 cr of equipment held back because freight to the Gulf and Europe roughly doubled; without it growth would have been 18-20%. Order intake was a record ₹${n0(Q1.orderIntake)} cr (IG ₹${Q1.intakeMix.IG} cr) and the order book ₹${n0(Q1.orderBook)} cr.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 4-Aug-2026; Q4FY26 call, 13-May-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Growth', '18-20% revenue growth in FY27 reaffirmed ("Absolutely"); Q1 shortfall to be made up in Q2; FY28 25-30% (MNCL\'s call notes)'],
      ['Margin', 'EBITDA 21-24% including other income ("within the range"); product mix drives quarter-to-quarter swings'],
      ['Orders', 'Quarterly intake guide of ₹450-500 cr to be revised "slightly" up; lumpy space and mini-LNG orders could lift it further; ~₹1,200 cr of the Mar-2026 book to be executed in FY27'],
      ['Space', 'One US customer: orders above ₹1,000 cr over three quarters; delivery by end-FY28; percentage of completion in FY27, dispatch in FY28'],
      ['Capacity', 'Savli fully producing; Kandla (ultra-large tanks) to start by end-Dec-2026 or mid-Jan-2027; keg utilisation 30% to 50-60% by FY27-end'],
      ['US market', 'Cannot enter before 2028 under the non-compete; preparing for it'],
      ['Liquidity', `Total fund availability ₹331 cr at Jun-2026 (₹257 cr at Mar-2026)`],
    ], source: 'Q1FY27 and Q4FY26 call transcripts and presentations (BSE); MNCL (5-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹94-95 cr in H2FY26, ₹76 cr in Q1FY27', unit: 'EBITDA before other income (₹ crore)', x: 'Q.labels', series: [{ name: 'EBITDA', ref: 'Q.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Quarterly revenue: Q1 is seasonally the weakest', unit: 'Revenue (₹ crore)', x: 'Q.labels', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: amber. Percentage-of-completion revenue is outrunning cash',
  blocks: [
    { p: `The audit is clean: ${MG.auditor} The issue is timing. A growing share of revenue is booked on percentage of completion (POC) as long projects are built, so profit is recognised before customers are billed. Contract assets rose from ₹${n0(FY26.contractAssetsFY25)} cr to ₹${n0(FY26.contractAssets)} cr in FY26 (24% of revenue), and operating cash flow (₹${n0(FY26.cfo)} cr) was 34% of EBITDA. Customer advances (₹${n0(FY26.customerAdvances)} cr) are large and still rising, which is a good sign: customers are paying ahead. Other income (₹${n1(FY26.otherIncome)} cr in FY26: mutual-fund gains ₹${n1(FY26.mfGains)} cr, exchange gains ₹${n1(FY26.fxGain)} cr, write-backs ₹${n1(FY26.writeBacks)} cr) was 13% of pre-tax profit; ₹${n0(ttmOI)} cr in the four quarters to Jun-2026. Exceptional items are small (+₹7.2 cr FY25, −₹3.3 cr FY26).` },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'Finding'], wide: [1], rows: [
      ['Auditor and opinion', 'S R B C & Co LLP (EY network); unmodified; key audit matter on revenue from long-term design-build contracts'],
      ['Revenue recognition', `POC on projects (Bahamas, Wust, Hyundai, Highview, Edge, the space tanks); contract assets ₹${n0(FY26.contractAssets)} cr`],
      ['Cash conversion', `Operating cash flow ₹177 / 122 / 122 / ${n0(FY26.cfo)} cr (FY23-26) vs EBITDA ₹205 / 252 / 285 / 343 cr`],
      ['Other income', 'Market-linked (mutual-fund marks, exchange rates); FY25 ₹40.7 cr, FY26 ₹45.2 cr; Q1FY27 ₹10.8 cr'],
      ['Related parties', C.profile.relatedParty],
      ['Provisions', 'Slow-moving inventory provision ₹6.7 cr and credit-loss provision ₹0.4 cr in FY26 (cash-flow statement)'],
      ['Disclosure', 'Verticals reported only as revenue; no margins by vertical; Q2/Q3 vertical splits only in charts'],
    ], source: 'AR FY26 (notes 26-28, 35, 36; auditor\'s report; cash-flow statement); calls' } },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the profit is wrong, and advances cover much of the work in progress. But POC accounting on big, first-of-kind projects can reverse if a project slips or is re-scoped, and cash flow has not grown for three years. We want to see contract assets fall relative to revenue as the space tanks are delivered in FY28.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (the Jain family, all individuals) held ${n2(OH.promoters)}% at Jun-2026 (75.00% from listing to Mar-2026); we have not seen a disclosure explaining the small change, so we do not call it a sale. We could not read the per-holder split for Jun-2026 (gap). ${OH.mar26} At Jun-2026 FIIs held ${n2(OH.fiis)}%, domestic institutions ${n2(OH.diis)}% and the public ${n2(OH.public)}% across ~${n0(OH.shareholders / 1000)},000 holders. ${OH.pledge} Free float is only ~25%, which limits index weight and liquidity.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-controlled company with professional management and large related-party sales',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.chair}; ${MG.ceo}; CFO ${MG.cfo}`, 'Professional'],
      ['Execution', 'Revenue +22% a year FY21-26 at a stable margin; Q1FY27 missed the run-rate on freight; FY26 met its margin guidance', 'Good'],
      ['Related parties', 'Sales to INOX Air Products ₹145 cr in FY26 (~9% of revenue), up to ₹200 cr approved for FY27; directors Pavan and Siddharth Jain hold indirect stakes in IAPL (AR FY26)', 'Amber'],
      ['Legal', 'US tribunal found a breach of the 2018 non-compete through a storage agency (₹8.5 cr of costs; other claims dismissed)', 'Amber'],
      ['Capital allocation', 'Net cash, modest capex, ₹2 dividend; pre-IPO payouts were high (67% for FY23)', 'Fair'],
      ['Promoter behaviour', '75.00% held through the IPO lock-in to Mar-2026, 74.86% at Jun-2026 (no disclosure seen on the change); no pledge reported', 'Fair'],
      ['Board', `${MG.board}`, 'Fair'],
      ['Disclosure', 'Regular calls and presentations, order book by vertical; no vertical margins; presentation PAT differs from the reported figure in Q1FY27', 'Fair'],
    ], source: 'AR FY26 (board\'s report, AGM notice, notes 35-36); calls; Screener.in shareholding' } },
    { callout: '**Governance flag: AMBER.** We see no red flags in what we read: the audit is clean, the CEO and CFO are professionals and the balance sheet is conservative. The amber is for the size of related-party sales to a family gas company, the US non-compete breach finding, and the thin free float.' },
  ],
};

const sdc = d => `${+d.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}, below the only post-Q1 broker estimate',
  blocks: [
    { p: 'Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (built by vertical, chapters "Industrial Gas & space" and "LNG, science & kegs"); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr with Kandla; interest ₹{{F.interest.0|num}} / ₹{{F.interest.1|num}} / ₹{{F.interest.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (6.5% on net cash plus write-backs and modest exchange gains); tax {{as.taxRate.0|pct}}. Working capital is held at FY26\'s ratio to revenue (~28%), so operating cash flow rises with profit; history says it may not.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; cash net of debt in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs MNCL (the only full post-Q1 estimate set)', head: ['', 'GAM', `MNCL (${sdc(mncl.date)})`, 'GAM vs MNCL'], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', n0(mncl.rev.FY27E), pc((F.sales[0] / mncl.rev.FY27E - 1) * 100)],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', n0(mncl.rev.FY28E), pc((F.sales[1] / mncl.rev.FY28E - 1) * 100)],
      ['Revenue FY29E (₹ cr)', '{{F.sales.2|num}}', n0(mncl.rev.FY29E), pc((F.sales[2] / mncl.rev.FY29E - 1) * 100)],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', `${mncl.ebitdaMargin.FY28E}%`, ''],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', n2(mncl.eps.FY27E), pc((F.eps[0] / mncl.eps.FY27E - 1) * 100)],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', n2(mncl.eps.FY28E), pc((F.eps[1] / mncl.eps.FY28E - 1) * 100)],
      { hl: true, cells: ['**EPS FY29E (₹)**', '**{{F.eps.2|n2}}**', `**${n2(mncl.eps.FY29E)}**`, `**${pc((F.eps[2] / mncl.eps.FY29E - 1) * 100)}**`] },
    ], source: 'MNCL Q1FY27 update (5-Aug-2026, read in full); older FY27E EPS: Systematix ₹34.09 (Oct-2025), Eastern ₹36 (Feb-2026).' } },
    { callout: '**Where we differ:** our FY27E is close to MNCL\'s; the gap opens in FY29E. MNCL assumes 30% growth in both FY28E and FY29E; we assume the space orders lift FY28E (+{{F.salesGrowth.1|pct}}) but are not repeated at the same scale in FY29E (+{{F.salesGrowth.2|pct}}). If the US customer, ISRO and others keep ordering launch infrastructure at this pace, MNCL\'s numbers are reachable; we would rather see the next order first.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
