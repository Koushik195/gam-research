// Cupid report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs guidance.
const X = require('./CUPID.ctx');
const { C, D, F, A, AS, n0, n1, n2, pc1, b, OI26, FY26, Q1, BS, GD, INV, PR, sq, gainsFY26, guideEps } = X;
const GV = C.governance;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26');
const restMargin = (F.ebitda[0] - Q1.ebitda) / (F.sales[0] - Q1.revenue) * 100;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenueLy - 1) * 100)}%, EBITDA margin ${Q1.ebitdaMarginPct}%, profit +${Math.round((Q1.pat / Q1.patLy - 1) * 100)}%; guidance raised again`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue from operations', n1(Q1.revenueLy), n1(Q1.revenueQ4), n1(Q1.revenue), yoy(Q1.revenue, Q1.revenueLy)],
      ['EBITDA', n1(Q1.ebitdaLy), n1(q4.ebitda), n1(Q1.ebitda), yoy(Q1.ebitda, Q1.ebitdaLy)],
      ['EBITDA margin', Q1.ebitdaMarginLyPct + '%', q4.marginPct + '%', Q1.ebitdaMarginPct + '%', `+${Math.round((Q1.ebitdaMarginPct - Q1.ebitdaMarginLyPct) * 100)} bp`],
      ['Other income', '~4.9', '12.1', n1(Q1.otherIncome), 'cash moved into Baazar Style and GII'],
      ['Profit before tax', '19.6', '47.5', n1(Q1.pbt), yoy(Q1.pbt, 19.56)],
      { hl: true, cells: ['**Net profit**', `**${n1(Q1.patLy)}**`, `**${n1(Q1.patQ4)}**`, `**${n1(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patLy)}**`] },
      ['EPS (₹)', '0.11', '0.27', n2(Q1.eps), `tax ${n1(Q1.tax / Q1.pbt * 100)}%`],
      ['Other comprehensive income', '–', '–', n1(Q1.oci), 'fair-value loss on equity instruments'],
    ], source: 'Q1FY27 results (7-Aug-2026) as reported by Angel One (10-Aug-2026) and Ventura (13-Aug-2026); Q4FY26 presentation; Screener.in. Q1FY26 other income from Screener\'s schedule.' } },
    { bullets: [
      `**What drove it:** ${Q1.drivers}.`,
      `**Other income collapsed** from ₹12.1 cr in Q4FY26 to ₹${n1(Q1.otherIncome)} cr: the cash that earned interest and fair-value gains in FY26 went into Baazar Style warrants and shares (₹${n1(INV.baazar.deployedApr26 + INV.baazar.deployedMay26)} cr in April-May) and the GII fund (USD 5 mn in July).`,
      `**Guidance (Aug-2026):** FY27 revenue ₹725-750 cr and net profit ₹210-225 cr (May-2026: ₹${GD.may26.FY27.revenue} cr and ₹${GD.may26.FY27.pat} cr); FY28 revenue ₹${n0(GD.aug26.FY28.revenue)} cr (was ₹${GD.may26.FY28.revenue} cr) and FY29 ₹${n0(GD.aug26.FY29.revenue)} cr (was ₹${n0(GD.may26.FY29.revenue)} cr). FY26 guidance (₹335 cr / ₹100 cr) was beaten (₹358 cr / ₹108 cr).`,
      '**Not available to us:** a Q1FY27 presentation or call transcript (none listed; NSE archive refused our connection), so the product mix, export share and order book for the quarter are unknown.',
    ] },
    { callout: `**Why it matters:** Q1 alone is ${Math.round(Q1.revenue / F.sales[0] * 100)}% of our FY27E revenue. Our FY27E EBITDA margin of {{F.ebitdaMargin.0|pct}} needs the remaining three quarters to average ${n1(restMargin)}%, below Q1's ${Q1.ebitdaMarginPct}%, as FMCG through Baazar stores (lower margin) grows. If Q1's margin held all year, FY27E EPS would be ~₹${n2((F.sales[0] * Q1.ebitdaMarginPct / 100 - F.dep[0] + F.otherIncome[0] - F.interest[0]) * 0.75 / F.shares)}; guidance's midpoint is ₹${n2(guideEps.fy27)}.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: AMBER. A clean audit, but weak cash conversion, investment gains inside profit and a large equity stake marked through OCI',
  blocks: [
    { bullets: [
      `**Cash conversion is poor.** Operating cash flow was ₹${n0(A.cfo[b])} cr in FY26 against EBITDA of ₹${n0(A.ebitda[b])} cr (${Math.round(A.cfo[b] / A.ebitda[b] * 100)}%), ₹${n0(A.cfo[b - 1])} cr in FY25 and ₹${n0(A.cfo[b - 2])} cr in FY24. Receivables were ₹${n1(BS.receivables)} cr (${Math.round(BS.receivables / FY26.revenue * 365)} days of revenue) and inventories ₹${n1(BS.inventories)} cr. Management explains the inventory as more than six months of raw materials held on purpose. Tender customers (UN agencies, governments) are good credits but slow payers. The engine holds working capital at ${n0(F.owcPct)}% of revenue, so our forecasts absorb ~₹${n0(F.owc[0] - F.owcPct / 100 * A.sales[b])} cr of cash in FY27E.`,
      `**Investment gains inside other income.** FY26 other income of ₹${n1(OI26.total)} cr included ₹${n1(OI26.fvtplGain)} cr of fair-value gains on investments, ₹${n1(OI26.fxOnInvestments)} cr of currency gains on investments and ₹${n1(OI26.profitOnSale)} cr of profit on sale: ₹${n1(gainsFY26)} cr, ${Math.round(gainsFY26 / FY26.pbt * 100)}% of pre-tax profit. Interest income was ₹${n1(OI26.interest)} cr. We assume no gains in FY27-29E.`,
      `**A large stake marked through OCI.** The Baazar Style Retail warrants and shares are held at fair value through other comprehensive income: Q1FY27 profit was ₹${n1(Q1.pat)} cr but total comprehensive income only ₹${n1(Q1.tci)} cr after a ₹${n1(Math.abs(Q1.oci))} cr fair-value loss. The P/E ignores these swings; book value does not.`,
      `**Export incentives and currency.** Other operating revenue of ₹${n1(FY26.revenue - 351.06)} cr in FY26 includes export incentives (₹4.2 cr) and net currency gains (₹3.0 cr) less a forward-contract loss (₹2.5 cr) (AR FY26 note 26).`,
      `**Audit.** ${GV.auditor}. Tax at the new-regime rate (25.168%; effective 24.0% in FY26).`,
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing in the audit or disclosures points to misstatement, but three things make reported profit a less reliable guide to cash than usual: working capital that absorbed most of three years\' EBITDA, investment gains that were ~10% of FY26 pre-tax profit and have gone, and a large equity stake whose losses bypass the P&L.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Promoters own ${OH.categories.promoters}% (Jun-2026): ${OH.promoters}. Foreign investors own ${OH.categories.fii}%, domestic institutions ${OH.categories.dii}% and the public ${OH.categories.public}%. ${OH.trend}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Promoter dealings on record before 30-Sep-2026', head: ['Date', 'What the source says'], wide: [1], rows: C.promoterDealings.map(p => [p.date, p.text]), source: 'Sahi (26-Aug-2026); Business Today (17-Aug-2026)' } },
  { callout: `**Our read:** the promoter group has been adding, not selling, and pledged only ~3.42% of its shares per the AR (which also prints 34.26% once; see governance). Institutions hold ~4.5%; the register is dominated by ${(OH.shareholders / 1e5).toFixed(2)} lakh retail holders, up from ${(OH.shareholdersMar25 / 1e5).toFixed(2)} lakh in Mar-2025. That base can move the price a long way from fundamentals.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A clean audit and modest pay; the CMD chairs the board, the pledge disclosure is inconsistent, and a large equity bet',
  blocks: [
    { p: `${PR.cmd}. ${PR.ed}. CFO: ${PR.cfo}. ${GV.board}. Auditor: ${GV.auditor}.` },
    { verdicts: [
      ['Audit and accounts', 'Strong', GV.auditor, 'Low misstatement risk.'],
      ['Board', 'Moderate', GV.board, 'Independent majority; the CMD also chairs, and his brother is the other executive.'],
      ['Pay', 'Strong', GV.pay, 'Modest for the profit earned.'],
      ['Related parties', 'Strong', GV.relatedParty, 'Nothing of concern.'],
      ['Pledge and disclosure', 'Weak', GV.pledge, 'A tenfold inconsistency in one document on a governance-critical number.'],
      ['Capital allocation', 'Moderate', `₹${n1(INV.baazar.commitment)} cr committed to Baazar Style Retail warrants against ₹${n0(BS.equity)} cr of net worth; GII fund; no dividend since FY23. ${GV.penalties}.`, 'A large equity bet outside the core business.'],
      ['Employee stock plan', 'Strong', GV.esop, 'Dilution under 0.2%.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (directors\' report, Annexure 4, notes 37 and 40, corporate governance report); Q4FY26 presentation' },
    { callout: '**Governance flag: AMBER** (matches the cover). Four of seven areas are Strong. AMBER, not GREEN, because the annual report gives two different promoter-pledge figures (3.42% and 34.26%), the board is chaired by the managing director, and a third of the company\'s net worth has been committed to warrants of a listed retailer under a new promoter whose record runs only from 2023.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}, below management\'s targets',
  blocks: [
    { p: `Revenue from the product build: {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}. Other income ${AS.treasuryYield[0]}% on the engine's net treasury (no investment gains). Depreciation rises with Palava (capex ₹${AS.capex.join(' / ')} cr, our assumption). Tax 25%. No dividend.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Cash from operations', ref: 'fin.cfo' }, { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs management (no broker estimates exist)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**GAM revenue (₹ cr)**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['Management revenue, Aug-2026 (₹ cr)', '725-750', n0(GD.aug26.FY28.revenue), n0(GD.aug26.FY29.revenue)],
      ['Management revenue, May-2026 (₹ cr)', n0(GD.may26.FY27.revenue), n0(GD.may26.FY28.revenue), n0(GD.may26.FY29.revenue)],
      { hl: true, cells: ['**GAM net profit (₹ cr)**', '**{{F.pat.0|num}}**', '**{{F.pat.1|num}}**', '**{{F.pat.2|num}}**'] },
      ['Management net profit (₹ cr)', '210-225 (Aug-2026)', `${GD.may26.FY28.pat} (May-2026)`, `${GD.may26.FY29.pat} (May-2026)`],
      ['GAM EPS (₹)', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '{{F.eps.2|n2}}'],
      ['Management EPS on 134.47 cr shares (₹)', n2(guideEps.fy27), n2(guideEps.fy28May), n2(guideEps.fy29May)],
    ], source: `Q4FY26 presentation (15-May-2026); AR FY26 chairman's letter (Aug-2026); GAM. ${D.consensus.note}` } },
    { callout: `Our FY27E profit is ~${Math.round((1 - F.pat[0] / 217.5) * 100)}% below the guidance midpoint and FY29E ~${Math.round((1 - F.pat[2] / GD.may26.FY29.pat) * 100)}% below the May-2026 target. We give the company credit for FY26, but not for a tripling of FMCG in a year through a partner's stores or for a new plant filling on schedule. Even on management's own numbers the stock trades at ${n1(X.impliedPeGuide)}x Sep-28E EPS.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
