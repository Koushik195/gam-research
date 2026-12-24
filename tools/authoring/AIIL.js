// Authoring source for the Authum Investment & Infrastructure initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated (subsidiaries OEDL (ex-RCFL), India SME ARC, Authum AMC, Primetek Pens, Billion Dream Sports, Authum
// Foundation; associate Rivaara Labs). FY15-FY22 dropped, Tax % re-aligned and FY26 profit set to owners by AIIL.patch.js.
// Part A (this file): chapters on reported financials. Part B: AIIL.research.js. Usage: node tools/authoring/AIIL.js
const X = require('./AIIL.ctx');
const { fs, path, RD, C, A, SA, SQ, Q1, F6, n0, n1, price, bps, book } = X;
const FYS = SA.map(a => a.fy), BH = C.bookHistory.march, MY = Object.keys(BH);
const SRC = 'Screener.in (consolidated); audited results FY25-FY26; Q1FY27 results; GAM Research';

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Profit is a scoreboard for the market and for recoveries, not a spread',
  blocks: [
    { p: `Consolidated profit to owners was ₹${n0(F6.patOwners)} cr in FY26 (EPS ₹${n1(F6.eps)}), less than half of FY25's ₹${n0(SA[2].pat)} cr. The company's own revenue split shows why: investment income through profit fell from ₹${n0(F6.revMixFY25.investment)} cr to ₹${n0(F6.revMix.investment)} cr, while **recoveries and provision write-backs on the loan books bought from the Reliance group** were ₹${n0(F6.revMix.recoveries)} cr, two-thirds of FY26 income. Interest on the credit book was ₹${n0(F6.revMix.interest)} cr. Below the profit line, shares held through other comprehensive income (OCI) lost ₹1,985 cr after tax (FY26 OCI), so total comprehensive income was **₹${n0(F6.tci)} cr**: book value barely moved in FY26.` },
    { pair: [
      { type: 'stacked', title: 'Segment income: investment gains collapsed in FY26, lending income was mostly recoveries', unit: '₹ crore (segment revenue, total income)', x: ['FY25', 'FY26'], series: [{ name: 'Investment activity', values: [SA[2].inv, SA[3].inv].map(Math.round), fmt: 'num' }, { name: 'Lending activity', values: [SA[2].lend, SA[3].lend].map(Math.round), fmt: 'num' }, { name: 'Rental and ARC', values: [SA[2].other, SA[3].other].map(Math.round), fmt: 'num' }], labels: 'none', source: 'Audited results FY26; Q1FY26 results (FY25 column)' },
      { type: 'column', title: 'EPS: about ₹50 for three years, then ₹22.7 in FY26', unit: 'EPS (₹, per Re1 share, bonus-adjusted)', x: 'fin.labels', from: 'FY23', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly segment income and what reached reserves (₹ crore, consolidated)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Investment activity', ...SQ.map(q => n0(q.inv))], ['Lending activity', ...SQ.map(q => n0(q.lend))], ['Rental and ARC', ...SQ.map(q => n0(q.rental + q.arc))],
      { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] }, ['Other comprehensive income (mostly shares)', ...SQ.map(q => n0(q.oci))], { hl: true, cells: ['**Total comprehensive income (owners)**', ...SQ.map(q => `**${n0(q.tci)}**`)] },
    ], source: 'Quarterly results Q1FY26-Q1FY27 (Q2FY26 segments derived as FY26 less the other three quarters)' } },
    { p: `**Q1FY27 (June 2026).** Profit ₹${n0(Q1.pat)} cr (EPS ₹${n1(Q1.eps)}), up 18% on ₹${n0(Q1.patQ1FY26)} cr a year ago, almost all from the investment book (₹${n0(SQ[4].inv)} cr of segment income) as share prices rose. Lending income was ₹${n0(SQ[4].lend)} cr; finance cost ₹${n0(Q1.finance)} cr, three times a year ago, now that the company borrows from its promoter company and has issued preference shares. Credit impairment was ₹${n0(Q1.impairment)} cr. OCI added ₹${n0(Q1.oci)} cr, so book value rose ₹${n0(Q1.tciOwners)} cr in one quarter to ₹${n0(book)} cr (₹${n1(bps)} a share).` },
    { callout: `**So what:** a 10% move in the listed part of the investment book changes value by about ₹${n0(X.listedInv / 10)} cr, about half a year of FY26 profit. The recoveries that carried FY25-FY26 profit are running down (acquired book ₹${n0(F6.acquired)} cr at Mar-26). That is why we value Authum on its book and the price the market pays for it, and use P/E only as a cross-check.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital and funding', kicker: 'Capital allocation', title: 'Capital: no dividends, recycled gains, and a promoter company that now lends ₹5,000 cr of headroom',
  blocks: [
    { p: `Authum pays no dividend (none declared for FY23-FY26) and has never bought back shares. Gains are recycled: FY25 exits realised ₹${n0(F6.exitGains.fy25)} cr of profit and FY26 ₹${n0(F6.exitGains.fy26)} cr (best exit ${F6.exitGains.bestMoicFy26}x invested capital, company figures). In FY26 it bought a debt-buyout platform (India SME ARC), Primetek Pens (ex-BIC Cello) and a sports-gaming company, and lent ₹${n0(F6.disbursedLoans)} cr of new loans.` },
    { exhibit: { type: 'table', title: 'Moves that changed the numbers', head: ['When', 'Move', 'Effect'], wide: [1, 2], rows: C.corporateActions.map(a => [a.date, a.what.replace(/Rs(?=[0-9])/g, '₹'), a.src]), source: 'Company filings (sources in the last column)' } },
    { p: `**Funding now leans on the promoter.** Borrowings and payables rose from ₹${n0(1398.1)} cr to ₹${n0(F6.borrowingsPayables)} cr in FY26: ₹${n0(F6.prefShares)} cr of redeemable preference shares (₹2,050 cr issued to Mentor Capital, the promoter's company), ₹${n0(F6.icdMentor)} cr of inter-corporate deposits from Mentor Capital, ₹${n0(F6.thirdParty)} cr of bank lines and ₹${n0(F6.dissenting)} cr set aside for creditors who dissented from the RCFL resolution plan. The notice for the 28-Sep-2026 AGM sought shareholders' approval to borrow up to ₹5,000 cr from Mentor Capital until the 2027 AGM. Leverage is still low (debt-to-equity 0.23x, CRAR ${F6.crar}%).` },
    { callout: '**Verdict on capital allocation: effective for the family, opaque for minorities.** The record of buying distressed assets cheaply and recycling gains is real. But minorities get no cash, and the group\'s own company is both the main lender and a holder of preference capital. Terms are said to be at arm\'s length; we have no way to check them.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: ₹${n0(F6.investments)} cr of investments and ₹${n0(F6.loans)} cr of loans at March 2026; book ₹${n0(book)} cr at June`,
  blocks: [
    { exhibit: { type: 'table', title: 'Consolidated, 31 March (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Investments (flow and strategic)', '3,544', '8,779', '12,641', n0(F6.investments)], ['Loans and credit substitutes', '2,252', '1,680', '2,163', n0(F6.loans)], ['Cash, property and other', '1,104', '1,162', '1,283', '1,730'],
      { hl: true, cells: ['**Net worth (owners)**', ...MY.slice(2).map(y => `**${n0(BH[y])}**`)] }, ['Net worth per share (₹, 84.92 crore shares)', ...MY.slice(2).map(y => n1(BH[y] / X.sh))], ['Borrowings and payables', '3,483', '1,276', '1,398', n0(F6.borrowingsPayables)],
    ], source: 'Corporate presentation, May 2026 (pp. 23-24); Q1FY27 results (Mar-26 net worth as restated)' } },
    { p: `Listed shares are carried at market and unlisted ones at management's fair-value estimates; the >20% stakes in Prataap Snacks, Nitco, MIRC Electronics and Katra Phytochem are also held at fair value, not equity-accounted (the auditors draw attention to this). So book value is close to what the holdings are worth. Net deferred tax is only ₹${n0(F6.dtlNet)} cr (Mar-26) because tax losses from the Reliance books offset tax on unrealised gains. At ₹${n1(price)} the stock trades at ${n1(price / bps)}x the June 2026 book of ₹${n1(bps)} a share.` },
    { callout: `**Solvency is not the issue; valuation is.** Third-party debt is under ₹500 cr and CRAR is ${F6.crar}%. The risk is the price paid for a marked-to-market book, and how much of that book (22% unlisted) rests on management's own estimates.` },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./AIIL.statements'));

if (require.main === module) {
  const B = require('./AIIL.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'AIIL', listing: 'NSE: AIIL · BSE: 539177', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
