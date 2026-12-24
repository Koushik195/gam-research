// Rubicon Research report, part 4: moat, margins, earnings quality, capital allocation, ownership, management and governance.
const X = require('./RUBICON.ctx');
const { C, D, A, F, AS, n0, n1, b, ai, sep, SA, SQ, Q1, FY26, divYield, MULT, SHARES, epsSep28 } = X;
const MG = C.management, OW = D.ownership, GB = C.gaBlockDeal;
const SCORES = ['Strong', 'Strong', 'Moderate', 'Weak', 'Weak'];
const opex = s => Math.round((s.grossProfit - s.rd - s.opEbitda) / s.revenue * 1000) / 10;
const ptEbitda = sep(F.sales) / 100, ptEps = ptEbitda * (1 - AS.taxRate[2] / 100) / SHARES;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in product choice and formulation skill; no scale, and the buyers hold the power',
  blocks: [
    { p: 'A moat is a lasting advantage that lets a company earn more than its cost of capital for longer than rivals. In US generics that is rare: products are copies, buyers are concentrated and any profitable product attracts new filers. Rubicon\'s returns (pre-tax ROACE 36% on the company\'s measure, ROE ~27%) come from choosing products that few others can or will make, making them reliably, and launching quickly. That is an edge that has to be renewed product by product; it is not a wall. Against Sun, Zydus, Lupin or Aurobindo, Rubicon\'s US book (~USD210 mn) is small, and it has none of their scale in buying, manufacturing or bargaining with wholesalers.' },
    { verdicts: D.moat.map((m, i) => [m.source, SCORES[i], m.evidence, m.verdict]), head: ['Factor', 'Score', 'Evidence', 'So what'], title: 'Moat scorecard: two strong, one moderate, two weak', source: 'Q1FY27 deck (IQVIA and Frost & Sullivan data chosen by the company); AR FY26; GAM Research' },
    { callout: '**Verdict:** a narrow, renewable moat. The evidence that product selection works is good (prices up while the market fell, share won as a late entrant, 88% of approvals launched), but most of it is the company\'s own presentation of third-party data. The edge must be re-earned with each filing, and the five buyers that take 72% of revenue will squeeze any product that loses its scarcity.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins', kicker: 'Profitability', title: 'Margins: operating EBITDA up from 18% (FY24) to 24% (Q1FY27) as R&D and overheads fell as a share of revenue; we model 23.5-24.5%',
  blocks: [
    { p: `Rubicon reports "operating EBITDA" after R&D and before other income (the same as Screener's operating profit). It rose from 18.1% of revenue in FY24 to 20.6%, ${n1(A.ebitdaMargin[b])}% in FY26 and ${Q1.opEbitdaPct}% in Q1FY27. Gross margin did not drive it: it was 65-69% throughout and fell in FY26 as more volume went to contract manufacturers. The gains came from R&D (12.6% of revenue in FY24, ~11% since) and other operating costs (staff, selling, Validus) growing slower than revenue. For FY27 management raised its floor to "at least 23%" (from 22-23%) after Q1, despite three costs it flagged for Q2-Q4: the new ESOP scheme, Arinna's growth spending and pre-revenue costs at Pithampur and New Jersey.` },
    { pair: [
      { type: 'line', title: 'Quarterly margins: gross ~65-69%, operating EBITDA 22% to 24%', unit: '% of revenue', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }, { name: 'Operating EBITDA margin', values: SQ.map(q => q.opEbitdaPct), fmt: 'pct' }], labels: 'last', min: 0, max: 80, source: 'Company decks (rupee figures)' },
      { type: 'column', title: 'Where the gross profit goes, % of revenue', unit: '% of revenue', x: [...SA.map(s => s.fy), 'Q1FY27'], series: [{ name: 'R&D', values: [...SA.map(s => s.rdPct), Q1.rdPct], fmt: 'pct' }, { name: 'Other operating costs', values: [...SA.map(opex), opex(SQ[4])], fmt: 'pct' }, { name: 'Operating EBITDA', values: [...SA.map(s => s.opEbitdaPct), Q1.opEbitdaPct], fmt: 'pct' }], labels: 'all', source: 'Company decks; other costs = gross profit − R&D − operating EBITDA' },
    ] },
    { exhibit: { type: 'table', title: 'From Q1FY27 to our FY27E margin', head: ['Step', 'Operating EBITDA margin', 'Why'], wide: [2], rows: [
      ['FY26 reported', `${n1(A.ebitdaMargin[b])}%`, 'Gross margin 66.5% (outsourcing); R&D 11.0%'],
      ['Q1FY27 reported', `${Q1.opEbitdaPct}%`, 'Gross margin up 1.4 points as low-margin business was dropped; R&D 10.9%'],
      ['New ESOP scheme, Arinna, Pithampur and NJ pre-revenue costs', '−0.5 to −1 pt', 'Flagged by management for Q2-Q4'],
      ['R&D back to ~11% (₹60 cr a quarter)', '≈0', 'Guided ₹500 cr+ over FY26-Q1FY28'],
      { hl: true, cells: ['**Our FY27E**', '**{{F.ebitdaMargin.0|pct}}**', 'Guidance: "at least 23%"'] },
      ['Our FY28E / FY29E', '{{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}', 'Own plants replace contract manufacturing; specialty mix rises'],
    ], source: 'Q1FY27 deck and call; GAM estimates' } },
    { callout: `**Every point of margin** is ~₹${n0(ptEbitda)} cr of Sep-28E EBITDA, ~₹${n1(ptEps)} of EPS and ~₹${n0(ptEps * MULT.base)} a share at our ${MULT.base}x. Price is the bigger swing: a 5% fall in US prices on the whole book, with costs fixed, would take ~3-4 points off the margin.` },
  ],
};

const cfoY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], sumY = key => cfoY.reduce((s, y) => s + (A[key][ai(y)] || 0), 0);
const earnings = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative on R&D, but revenue rests on rebate estimates and working capital absorbs much of the profit',
  blocks: [
    { p: `Deloitte Haskins & Sells audits Rubicon and gave an unmodified opinion on FY26; its key audit matters were revenue cut-off and the estimates of chargebacks, rebates and returns. Two features pull in opposite directions. R&D is fully expensed (no capitalised development costs), which is conservative. But cash lags profit: over FY21-26 operating cash flow was ₹${n0(sumY('cfo'))} cr against ₹${n0(sumY('pat'))} cr of profit, FY26 ₹205 cr against ₹247 cr, and Q1FY27 only ₹28.5 cr (the company blames delayed GST refunds). Inventory was ₹${n0(A.inventories[b])} cr at Mar-26, ~550 days of material cost on Screener's measure; receivables ₹${n0(A.receivables[b])} cr.` },
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'Effect'], wide: [0, 1], rows: C.accounting.map(a => [a.item, a.effect]), source: 'AR FY26 (notes 31-32; auditor\'s report); Q1FY27 deck and call; Screener.in' } },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs profit: cash lags in growth years', unit: '₹ crore', x: cfoY, series: [{ name: 'Net profit', values: cfoY.map(y => A.pat[ai(y)]), fmt: 'num' }, { name: 'Operating cash flow', values: cfoY.map(y => A.cfo[ai(y)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Inventory and receivables: ~₹1,340 cr at Jun-26', unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Jun-26'], series: [{ name: 'Inventory', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(y => A.inventories[ai(y)]), Math.round(Q1.balance.inventory)], fmt: 'num' }, { name: 'Receivables', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(y => A.receivables[ai(y)]), Math.round(Q1.balance.receivables)], fmt: 'num' }], labels: 'all', source: 'Screener.in; Q1FY27 deck' },
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing looks aggressive in costs, and other income is small (no treasury book to flatter profit). But revenue is a net figure after ₹2,000 cr of estimated US deductions, and the business needs ~₹0.37 of working capital for every rupee of extra revenue, so free cash flow will stay well below profit while growth is this fast. We forecast operating cash flow of ₹{{F.cfo.0|num}} / {{F.cfo.1|num}} / {{F.cfo.2|num}} cr for FY27-29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital allocation', title: 'Capital allocation: small, cheap acquisitions (Satara, Validus, Pithampur, Arinna, New Jersey), little equity raised, returns ~27-36%',
  blocks: [
    { p: `Rubicon raised only ~₹115 cr of equity in FY20 to the IPO (company) and funded R&D and most growth from its own cash and working-capital debt. Its acquisitions have been small and opportunistic: Impopharma (FY20), Satara (FY22), Validus (FY24), AimRx and Pithampur (FY26, ₹149 cr), Arinna (FY27, ₹176 cr) and the New Jersey plant out of bankruptcy (USD2.9 mn). In FY21-26 it generated ₹${n0(sumY('cfo'))} cr of operating cash flow and spent ₹${n0(sumY('capex'))} cr on capex. ROE was ${n1(A.roe[b])}% in FY26 and the company's pre-tax return on average capital employed (excluding cash) 36%, even with ₹354 cr of capital not yet earning. The first dividend as a listed company, ₹1.50 a share (~10% payout, ~${n1(divYield)}% yield), follows its practice before listing. We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}.` },
    { pair: [
      { type: 'line', title: 'Returns: ROE ~27%; core return on capital ~29%', unit: '%', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'Return on operating capital (ex cash)', ref: 'fin.coreRoce', fmt: 'pct' }], labels: 'last', min: -20, max: 40, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Where the money went, FY20 to the IPO (company)', unit: '₹ crore', x: ['R&D (expensed)', 'Working capital', 'Capex', 'Equity raised', 'Debt raised', 'Internal accruals'], series: [{ name: '₹ cr', values: [653, 671, 496, 115, 475, 1231], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck (sources and uses of funds, FY2020 to Oct-2025)' },
    ] },
    { callout: '**Our view:** capital allocation has been disciplined and cheap: assets bought from distressed or exiting owners, funded mostly from profit. The questions now are Arinna (a new market for Rubicon, bought at ~₹200 cr for a business not yet profitable) and the pace of US branded spending at Validus. A low payout is right while working capital needs are this large.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group owned ${OW.promoters}% at Jun-2026: General Atlantic Singapore RR (${GB.gaBefore}%) and the founding family (Surabhi Sancheti 7.93%, Sumant Pilgaonkar 7.91%, Sudhir and Pratibha Pilgaonkar 3.90% each, Parag Sancheti 0.02% at Mar-2026; ~23.7% together). Domestic institutions owned ${OW.diis}%, foreign investors ${OW.fiis}% and ~${n0(OW.shareholders)} others ${OW.public}%. On 26-Aug-2026 General Atlantic sold ${GB.pct}% at ~₹${n0(GB.avgPrice)} (₹${n0(GB.valueCr)} cr) to domestic mutual funds, Premji Invest, Nomura, Temasek and others, leaving it ${GB.gaAfter}% and the promoter group ${GB.promoterGroupAfter}% (PTI, exchange data).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders', head: ['Holder', '% of shares', 'As of'], rows: OW.named.map(h => [h.holder, `${h.pct}%`, h.asOf]), source: 'AR FY26 standalone note 14d; PTI (27-Aug-2026)' } },
  { callout: `**Our read:** General Atlantic is a financial investor classed as a promoter. Its stake has fallen from 57.7% (Mar-2025) to 27.45% in eighteen months: ₹878 cr sold in the IPO at ₹485 (~11% of the company), dilution by the new shares, and 8.4% sold at ~₹1,660 in Aug-2026; its exit is a matter of timing, not intent. ${OW.lockIn} The family has not sold. Each block so far has been absorbed by institutions, but the supply is a cap on the shares while it lasts.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: an experienced founding team, a Big Four auditor and clean filings; a PE promoter heading for the exit and a CFO change to watch',
  blocks: [
    { p: `Rubicon is run by CEO Parag Sancheti (an economist, ex-Tata Strategic Management Group, at Rubicon for 12 years) with founder and MD Pratibha Pilgaonkar (R&D) and Narendra Borkar (US operations; built Sun's, Aurobindo's and Macleods' US formulations businesses). CFO Nitin Jajodia (since 2021) is to become Chief Commercial Officer once Rohit Saraogi (ex-Marico, Reckitt), who joined as CFO designate in Aug-2026, takes over. ${MG.board}. The CEO's pay rose ${MG.people[0].payIncreasePct}% in FY26 to ${MG.people[0].payRatioToMedian}x the median employee's; managerial pay overall +37.3% against +16.4% for the median employee.` },
    { verdicts: [
      ['Management and succession', 'Strong', 'Founder (MD), CEO and US head with long records; CFO succession planned and announced', 'Continuity with depth'],
      ['Board independence', 'Moderate', '4 of 8 independent; 2 General Atlantic nominees (up to 3 allowed by the 2019 shareholders\' agreement)', 'Adequate'],
      ['Audit', 'Strong', 'Deloitte Haskins & Sells; unmodified opinion; key audit matters on revenue and rebates', 'Appropriate for the risks'],
      ['Related parties', 'Strong', '"No material related party transactions" in FY26 (Board\'s report)', 'Clean'],
      ['Promoter structure and selling', 'Moderate', 'GA (a PE investor) is a promoter; sold ₹878 cr in the IPO and 8.4% in Aug-2026 (stake 57.7% → 27.45%); family did not sell', 'Overhang, not abuse'],
      ['Regulatory', 'Moderate', 'Ambernath never worse than VAI; Pithampur Form 483 (2 observations, Jul-2026) under response; NJ 483 (6) under the previous owner', 'Normal for the industry; watch Pithampur'],
      ['Pay', 'Moderate', `CEO +${MG.people[0].payIncreasePct}% in FY26, ${MG.people[0].payRatioToMedian}x the median; new ESOP scheme in FY27`, 'High growth in pay; dilution small so far'],
      ['Disclosure', 'Moderate', 'Unusually detailed KPIs (gross profit, R&D, USD revenue, concentration, specialty share, R&D productivity); no product names; tariff question not answered', 'Better than most peers; selective on risks'],
    ], head: ['Area', 'Score', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (Board\'s report, remuneration annexure, auditor\'s report); Q1FY27 deck and call; PTI; GAM Research' },
    { callout: '**Overall: AMBER.** We see no sign of minority abuse, the audit and disclosure are good and the family has kept its shares. The AMBER reflects structure rather than conduct: a private-equity promoter that is selling down, a CFO handover in the first year as a listed company, fast-rising executive pay and a new US plant and Indian business to integrate. None changes our valuation.' },
  ],
};

module.exports = { moat, margins, earnings, capital, ownership, governance, ptEbitda, ptEps };
