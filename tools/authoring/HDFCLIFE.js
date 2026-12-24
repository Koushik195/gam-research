// Authoring source for the HDFC Life initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated (HDFC Life plus two small wholly owned subsidiaries); FY26 EPS on 217.25 cr shares (HDFCLIFE.patch.js).
// Part A (this file): chapters on reported financials. Part B: HDFCLIFE.research.js. Usage: node tools/authoring/HDFCLIFE.js
const X = require('./HDFCLIFE.ctx');
const { fs, path, RD, C, SG, n0, n1, sh, price, evJun26, evPs } = X;
const K = C.annualKpis, SN = C.snapshot, SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27;
const SRC = 'Screener.in (consolidated); HDFC Life results filings; GAM Research';

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Reported profit grows about 7% a year; embedded value, the real measure, has compounded at 18%',
  blocks: [
    { p: `HDFC Life\'s revenue (₹${n0(SA.at(-1).revenue)} cr in FY26) is premiums plus investment income; almost all of it goes back out as claims, maturities and additions to policy reserves. What is left, net profit, was ₹${n0(SA.at(-1).pat)} cr in FY26 (+6%), against ₹${n0(SA.find(a => a.fy === 'FY21').pat)} cr in FY21. A life insurer books the cost of a new policy up front and its profit over the following decades, so faster growth holds reported profit down. The measure the company and the market use is embedded value (EV), which rose from ₹${n0(K[0].ev)} cr (Mar-21) to ₹${n0(evJun26)} cr (Jun-26).` },
    { pair: [
      { type: 'column', title: 'Net profit: ₹1,361 cr to ₹1,912 cr in five years', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'Net profit', values: SA.map(a => Math.round(a.pat)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Embedded value has more than doubled since FY21', unit: 'EV at 31 March (₹ crore)', x: K.map(k => k.fy), series: [{ name: 'EV', values: K.map(k => k.ev), fmt: 'num' }], labels: 'all', source: 'HDFC Life Q1FY27 investor presentation p.12 (₹ bn × 100); Indian Embedded Value' },
    ] },
    { pair: [
      { type: 'column', title: 'VNB stalled after FY23: ₹3,670 cr then ₹3,500-4,030 cr', unit: 'Value of new business (₹ crore)', x: K.map(k => k.fy), series: [{ name: 'VNB', values: K.map(k => k.vnb), fmt: 'num' }], labels: 'all', source: 'HDFC Life Q1FY27 investor presentation p.12; FY23 lifted by policies sold before the April-2023 tax change' },
      { type: 'line', title: 'Margins and returns have drifted down since FY23', unit: '%', x: SN.cols.slice(0, 4), series: [{ name: 'VNB margin', values: SN.vnbMargin.slice(0, 4), fmt: 'pct' }, { name: 'Operating return on EV', values: SN.opRoev.slice(0, 4), fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'HDFC Life investor presentations (Q4FY25 p.46; Q1FY27 p.37)' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Operating profit', ...SQ.map(q => n0(q.opProfit))], ['Other income', ...SQ.map(q => n0(q.otherIncome))], ['Profit before tax', ...SQ.map(q => n0(q.pbt))], { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in consolidated quarterly results' } },
    { p: `**Q1FY27 (June 2026).** Total APE (annualised new premium) rose ${Q1.apeGrowth}% to ₹${n0(Q1.totApe)} cr, individual APE only ${Q1.indApeGrowth}%, against about 15% for the private industry. VNB rose ${Q1.vnbGrowth}% to ₹${Q1.vnb} cr, a ${n1(Q1.margin)}% margin (${n1(Q1.marginExGst)}% before the GST effect). Profit was ₹${Q1.pat} cr (+${Q1.patGrowth}%), EV ₹${n0(Q1.ev)} cr (+${Q1.evGrowth}%), operating return on EV ${n1(Q1.rollingOpRoev)}% (rolling 12 months), solvency ${Q1.solvency}%. HDFC Bank\'s branches, ${Q1.hdfcBankShareOfRetailApe}% of retail APE, sold about the same as a year earlier; every other channel grew ${Q1.nonHdfcBankGrowth}%.` },
    { callout: '**So what:** do not value HDFC Life on its profit (the P/E is above 50x). Brokers, the company and our method all use embedded value. EV grows each year by roughly the value of new business plus the unwinding of the discount on existing business, less dividends; that "operating return" has fallen from 19.7% (FY23) to 15.0% (FY26).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital and dividends', kicker: 'Capital allocation', title: 'Capital: a quarter of profit paid out, sub-debt topped up, and ₹1,000 cr of new equity from HDFC Bank',
  blocks: [
    { p: 'A growing life insurer consumes capital: each new policy needs reserves and solvency capital before it earns. HDFC Life funds that from retained profit, subordinated debt and, when needed, new equity. It pays out about a quarter of profit as dividends.' },
    { exhibit: { type: 'table', title: 'Capital moves since 2022', head: ['When', 'Move', 'Amount (₹ cr)', 'Effect'], wide: [1, 3], rows: [
      ['Jan-2022', 'New shares issued to Exide Industries as part of the Exide Life acquisition', '—', 'Shares 202.1 → 211.3 crore (Screener equity capital)'],
      ['Mar-21 to Mar-26', 'Subordinated debt outstanding rises from ₹600 cr to ₹3,099 cr', '2,499 net', 'Counts towards solvency; FY26: ₹749 cr issued, ₹600 cr redeemed'],
      ['FY25 / FY26', 'Dividends paid', '430 / 454', 'Payout 24-27% of profit'],
      ['16-Jun-2026', `Preferential issue to HDFC Bank: 1.45 crore shares at ₹${C.prefIssue.price}`, n0(C.prefIssue.amountCr), `Solvency ${C.prefIssue.solvencyEffect}; HDFC Bank 50.21% → 50.54%`],
    ], source: 'Screener.in balance sheet; FY26 annual report (MD&A, published 24-Jun-2026, p.189); Angel One report of the allotment filing (16-Jun-2026); Q1FY27 investor presentation p.19' } },
    { callout: `**Verdict on capital: adequate, not abundant.** Solvency of ${Q1.solvency}% is above the 150% minimum, and management sees 15-18 months of runway plus ₹500 cr of sub-debt room (about 4 points). The ₹1,000 cr issue at ₹${C.prefIssue.price} was above today\'s ₹${n0(price)} price, so it did not dilute value per share. But a protection- and annuity-heavy mix uses more capital, and risk-based capital rules are still to come.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: ₹${(Q1.aum / 100000).toFixed(1)} lakh crore of assets under management, matched by policy liabilities`,
  blocks: [
    { exhibit: { type: 'table', title: 'Consolidated balance sheet, 31-Mar-2026 (₹ crore)', head: ['Item', '₹ crore', 'What it is'], wide: [2], rows: [
      ['Investments', n0(373340), 'Policyholders\' and shareholders\' funds, mostly government bonds and equities'], ['Policy liabilities and other liabilities', n0(369654), 'What HDFC Life owes policyholders; matched by the investments'],
      ['Subordinated debt', n0(3099), 'Counts as solvency capital'], ['Net worth (equity + reserves)', n0(2158 + 15592), `₹${n0((2158 + 15592) / 215.8)} a share on the 215.8 crore shares at March 2026`],
    ], source: 'Screener.in consolidated balance sheet, Mar-2026' } },
    { p: `Book value understates what an insurer owns. EV adds the present value of future profit on policies already sold (₹${n0(C.annualKpis.at(-1).vif)} cr of "value in force" at March 2026). At June 2026 EV was ₹${n0(evJun26)} cr, ₹${n0(evPs)} a share on 217.25 crore shares, so the price of ₹${n0(price)} is ${(price / evPs).toFixed(2)}x EV.` },
    { callout: `**The open items.** The GST authorities have confirmed demands of ₹1,041 cr plus 100% penalty and interest over input-tax credit (the company has appealed and holds it as a contingent liability; ₹256 cr was deposited under protest). Ind AS 117 accounting (the company is seeking forbearance for FY27) and risk-based capital could change reported profit and solvency, though not the cash economics.` },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./HDFCLIFE.statements'));

if (require.main === module) {
  const B = require('./HDFCLIFE.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'HDFCLIFE', listing: 'NSE: HDFCLIFE · BSE: 540777', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials (Insurance)', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
