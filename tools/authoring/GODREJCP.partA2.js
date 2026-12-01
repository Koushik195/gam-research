// GCPL report, Part A2: capital allocation and balance sheet (reported financials). Required by GODREJCP.js.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GODREJCP', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const TR = C.treasury, F6 = C.fy26, ND = C.netDebtHistory, DV = C.dividends.rows;
const n = v => Math.round(v).toLocaleString('en-IN');
const NDY = ['2020', '2021', '2022', '2023', '2024', '2025', '2026'];

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ₹2,825 cr for the Raymond brands, an exit from East Africa, and dividends above free cash flow; ₹2,290 cr of net cash became ₹727 cr of net debt',
  blocks: [
    { p: `GCPL needs little capital to run its business: capex was ₹555-606 cr a year in FY25-26 (~4% of revenue, India ₹442 cr in FY26) against operating cash flow of ₹2,488-2,577 cr. Its big decisions have been portfolio moves. It paid no dividends in FY22-23 while it rebuilt cash, then in May-2023 spent ₹2,825 cr on the FMCG business of Raymond Consumer Care (Park Avenue and KS deodorants and perfumes, KamaSutra condoms), its largest Indian deal; in Mar-2024 it sold Godrej East Africa Holdings (Tanzania) and the Kenya dry-hair business at a ₹927 cr loss after writing down ₹1,391 cr of African goodwill and brands; in Nov-2025 it bought Muuchstac (men's face wash) for an estimated ₹428 cr (₹289 cr upfront). Dividends resumed in FY24 and are now ~₹20 a share a year (₹5 a quarter): ₹2,557 cr was paid in FY25 and ₹2,046 cr in FY26, more than free cash flow, so treasury fell and commercial paper rose.` },
    { pair: [
      { type: 'column', title: 'Dividends paid per share: nil (FY22-23), then ₹5, ₹25, ₹20', unit: '₹ per share, by year paid', x: DV.map(d => d.fy), series: [{ name: 'Paid', values: DV.map(d => d.paid), fmt: 'num' }], labels: 'all', source: 'AR FY25-26 note 39; Screener cash flow' },
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Comment'], wide: [4], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', 'Screener'],
      ['Capex', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}', 'AR segment capex ₹606 cr (FY25), ₹555 cr (FY26)'],
      ['Acquisitions', '2,825', '–', '289', 'Raymond Consumer Care brands; Muuchstac upfront (₹139 cr more contingent)'],
      ['Disposals', 'East Africa, Kenya dry hair', '–', '–', '₹927 cr book loss in FY24; small cash'],
      ['Dividends paid', n(C.fy24.dividendsPaid), n(C.fy25.dividendsPaid), n(F6.dividendsPaid), '₹5 / 25 / 20 a share'],
      { hl: true, cells: ['**Net cash (+) / net debt (−) at year-end**', `**${n(-ND['2024'])}**`, `**${n(-ND['2025'])}**`, `**(${n(ND['2026'])})**`, 'Screener basis to Mar-25; Mar-26 company basis incl. leases'] },
    ], source: 'Screener.in cash flow; AR FY25-26 notes 23, 39, 46, 50' } },
    { callout: '**The capital question.** Every rupee GCPL earns now goes out as dividends or into brands, so growth investment (₹200 cr more media a year, ₹150 cr of R&D, ₹500 cr committed to pet care (₹200 cr more just put in via a rights issue), bolt-on deals the new CEO says he is open to) is funded from a balance sheet that has already moved to net debt. Net debt is small (~0.2x EBITDA) and the cost is modest, but the payout cannot rise further without more debt. We assume a 90% payout and no acquisitions; net debt drifts to ~₹{{F.treasury.2|num}} cr (shown negative) by FY29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(TR.mar26.netDebt)} cr of net debt, ₹10,205 cr of goodwill and brands (48% of assets) from a decade of acquisitions, and an unquantified US litigation`,
  blocks: [
    { p: `At Mar-26 GCPL had ₹${n(TR.mar26.borrowings)} cr of borrowings (₹${n(TR.mar26.commercialPaper)} cr of commercial paper in India at 5.9-7.45%, ₹${n(TR.mar26.bankLoans + TR.mar26.overdraft)} cr of bank loans and overdrafts, mostly abroad, at 4.5-29%) and ₹${n(TR.mar26.leases)} cr of leases, against ₹${n(TR.mar26.earning)} cr of earning treasury (cash ₹${n(TR.mar26.cash)} cr, mutual funds, government bonds and NBFC deposits and debentures): net debt ₹${n(TR.mar26.netDebt)} cr, ~0.2x EBITDA and under 1% of market value. Indian cash funds dividends; Indonesia holds deposits (₹81 cr of FY26 interest income); overseas units borrow locally. The asset side is dominated by goodwill (₹${n(F6.goodwill)} cr: Indonesia, Africa incl. Strength of Nature, Argentina, India) and brands (₹${n(F6.otherIntangibles)} cr, incl. Raymond's and Muuchstac's), which are not amortised but are tested for impairment: Africa's were cut by ₹1,391 cr in FY24. Equity is ₹${n(F6.equity)} cr, so ROE (~15-17%) is depressed by acquired intangibles. Trade working capital is modest: inventory ₹${n(F6.inventory)} cr and receivables ₹${n(F6.receivables)} cr against payables ₹${n(F6.tradePayables)} cr.` },
    { pair: [
      { type: 'column', title: 'From ₹2,290 cr net cash (Mar-23) to ₹727 cr net debt (Mar-26)', unit: '₹ crore; net cash (+) / net debt (−); Screener basis to Mar-25, company basis Mar-26', x: NDY.map(y => `Mar-${y.slice(2)}`), series: [{ name: 'Net cash', values: NDY.map(y => -ND[y]), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets; AR FY26 notes 5, 7, 13, 15, 23' },
      { type: 'line', title: 'Working capital: inventory ~80 days, payables ~115 days', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: `**Debt-like items not in net debt.** The Muuchstac contingent consideration (~₹${n(TR.muuchstacContingent)} cr), ₹${n(F6.contingentIncomeTax)} cr of disputed income tax and ₹${n(F6.contingentIndirect)} cr of indirect-tax demands, and the US class action against Strength of Nature over hair-relaxer products (part of a large multi-district case; GCPL says liability cannot be estimated; ₹44 cr of FY26 litigation costs). The relaxer case is the one balance-sheet risk that could be material and is not in any of our numbers. Modelling note: the engine's opening net treasury is set to the company basis (−₹727 cr; otherTreasury −₹78 cr for the unpaid-dividend balance, the Early Spring venture fund and a ₹5 cr Screener borrowings difference).` },
  ],
};

module.exports = { capital, balance };
