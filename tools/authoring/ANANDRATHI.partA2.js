// Anand Rathi Wealth report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt to speak of, ~₹1,000 cr of equity; about ₹420 cr of it sits in group-company instruments',
  blocks: [
    { p: 'At Mar-2026 total equity was ₹1,011.9 cr (₹13.7 cr of it minorities) against total assets of ₹1,328.8 cr (Q1FY27 deck p.42). Borrowings were ₹17.0 cr and lease liabilities ₹66.4 cr. The rest of the liabilities are mostly provisions for staff incentives (₹158 cr), paid once a year. The assets are what matter. Cash was ₹240.9 cr; "other financial assets" of ₹525.2 cr hold fixed deposits (₹298 cr, lien-marked against an overdraft) and structured products the company holds itself (₹86 cr issued by ARGFL, ₹29 cr by Anand Rathi Financial Services, ₹4 cr by Nuvama). Non-current investments of ₹263.7 cr are mainly the ~8% ARGFL stake at fair value (₹217 cr) and ARGFL perpetual debentures (₹86 cr). Goodwill and intangibles are small (₹10 cr).' },
    { pair: [
      { type: 'column', title: 'Net worth: 4x in five years with no new equity', unit: 'Net worth (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Cash and investments', unit: '₹ crore, Screener (cash; investments)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }, { name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the surplus sits, Mar-2026 (₹ crore)', head: ['Item', '₹ crore', 'Issuer / note'], rows: [
      ['Cash and cash equivalents', '240.9', 'Banks'],
      ['Fixed deposits (lien against overdraft)', '298.1', 'Banks'],
      ['Equity stake in ARGFL (fair value; ~8%)', '217.1', 'Group NBFC, unlisted; revalued every six months'],
      ['ARGFL perpetual debentures', '85.6', 'Group NBFC'],
      ['Structured products held', '119.5', 'ARGFL ₹86.1 cr, Anand Rathi Financial Services ₹29.4 cr, Nuvama ₹4.0 cr'],
      ['Borrowings and lease liabilities', '−83.4', 'Overdraft ₹17.0 cr; leases ₹66.4 cr'],
    ], source: 'AR FY26 standalone notes 6-7 (₹ lakh converted); Q1FY27 deck p.42; GAM Research' } },
    { callout: '**Why it matters.** About ₹418 cr of the company\'s ~₹1,000 cr of equity is invested in instruments issued by group companies (ARGFL equity, debentures and structured products, plus ARFSL structured products). The fair-value gains on the ARGFL stake (₹54.6 cr in FY26 and ~₹96 cr in Q1FY27) come from that exposure; a loss at ARGFL would flow back the same way. Our model treats all of it as treasury earning ~6.5% and forecasts no revaluation gains.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founders and their holding company ~41%, falling; Indian funds 10%, foreign investors 6%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters down from 48% to 41% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Largest holders, Mar-2026', unit: '% of shares', x: ['Anand Rathi Financial Services', 'Anand Rathi', 'Pradeep Gupta', 'Quant Mutual Fund', 'Priti Gupta', 'SBI Small Cap Fund', 'Azeez Family Trust', 'Pradeep Kumar Gupta HUF', 'Feroze Azeez', 'Jaipur Securities'], series: [{ name: 'Share', values: [19.92, 9.97, 4.43, 2.86, 2.66, 2.57, 2.17, 1.79, 1.53, 1.48], fmt: 'pct' }], labels: 'all', highlight: 'Anand Rathi Financial Services', source: 'AR FY26, general shareholder information (top ten at 31-Mar-2026)' },
    ] },
  ],
};

const IN = "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]";
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; revenue from operations, other income shown separately)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (after ESOP charge)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation (incl. leases)' },
      { key: 'otherIncome', name: 'Other income (incl. fair-value gains in actuals)', flag: { type: 'pct', th: 100 } }, { key: 'interest', name: 'Finance cost (mostly leases)', fn: IN }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true }, { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener; reported basis)', rows: [
      { key: 'sales', name: 'Revenue from operations', yoy: true, flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
