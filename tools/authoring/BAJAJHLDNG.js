// Authoring source for the Bajaj Holdings & Investment initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated (Bajaj Auto and Bajaj Finserv as associates; Maharashtra Scooters 51% subsidiary); profit after minorities
// and FY15-FY17 dropped by BAJAJHLDNG.patch.js. Part A (this file): chapters on reported financials. Part B: BAJAJHLDNG.research.js.
// Usage: node tools/authoring/BAJAJHLDNG.js
const X = require('./BAJAJHLDNG.ctx');
const { fs, path, RD, C, A, SA, SQ, n0, n1, sh, price, IT, ps } = X;
const F6 = C.fy26, Q1 = C.q1fy27, DV = C.dividends.perShare, FYS = SA.map(a => a.fy);
const SRC = 'Screener.in (consolidated, profit after minorities); annual reports FY21-FY26; GAM Research';

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Profit is mostly a share of Bajaj Auto\'s and Bajaj Finserv\'s profit; little of it arrives as cash',
  blocks: [
    { p: `Consolidated profit was ₹${n0(F6.consPat)} cr in FY26 (EPS ₹${n1(F6.eps)}), up 48%. Three things made it: the share of Bajaj Auto\'s and Bajaj Finserv\'s profit (₹${n0(F6.shareOfAssociates)} cr, +24%), a one-off gain of ₹1,522 cr on selling 1.04 crore Bajaj Finserv shares in June 2025, and the holdco\'s own income of ₹${n0(A26rev())} cr. Without the sale, profit was ₹${n0(F6.consPatExSale)} cr (+27%).` },
    { pair: [
      { type: 'stacked', title: 'Nearly all profit is the associates\' share', unit: '₹ crore', x: FYS, series: [{ name: 'Share of associates and other income', values: SA.map(a => Math.round(a.assocOther)), fmt: 'num' }, { name: 'Own revenue less costs', values: SA.map(a => Math.round(a.invRev - a.opex)), fmt: 'num' }], labels: 'none', source: SRC + '. FY26 other income includes the ₹1,522 cr Bajaj Finserv block-sale gain' },
      { type: 'column', title: 'EPS: ₹866 in FY26 (₹742 before the block sale), ₹{{F.eps.0|num}} in FY27E', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY18', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'num' }], labels: 'all', source: 'Screener.in; FY26 as filed; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'The cash that does arrive: dividends from the group', unit: 'Standalone dividends from associates and subsidiaries (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'Dividends received', values: [926, Math.round(F6.divFromGroup)], fmt: 'num' }], labels: 'all', source: 'FY26 annual report, MD&A table 3. FY26: Bajaj Auto ₹2,006 cr (₹210 a share), Bajaj Finserv ₹61 cr, Maharashtra Scooters ₹128 cr' },
      { type: 'column', title: 'And what BHIL pays out', unit: 'Dividend per share (₹)', x: Object.keys(DV), series: [{ name: '₹ a share', values: Object.values(DV), fmt: 'num' }], labels: 'all', source: 'Annual reports FY21-FY26. FY26 = ₹65 interim + ₹130 final; FY27 interim ₹65 declared 15-Sep-2026' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Costs', ...SQ.map(q => n0(q.expenses))], ['Share of associates and other', ...SQ.map(q => n0(q.otherIncome))], { hl: true, cells: ['**Net profit (after minorities)**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in consolidated quarterly results. Q1FY26 includes the ₹1,522 cr block-sale gain' } },
    { p: `**Q1FY27 (June 2026).** Profit ₹${n0(Q1.consPatForEps)} cr (EPS ₹${n1(Q1.eps)}), down 22% on a year ago because Q1FY26 held the block-sale gain; without it, up about 28%. The share of associates rose 25% to ₹${n0(Q1.shareOfAssociates)} cr: Bajaj Auto\'s profit +46% to ₹${n0(Q1.bajajAutoPat)} cr (KTM now consolidated) and Bajaj Finserv\'s +12% to ₹${n0(Q1.finservPat)} cr. Total income ₹${n1(Q1.totalIncome)} cr (+24%).` },
    { callout: '**So what:** the profit line says little about this stock. A 10% move in Bajaj Auto and Bajaj Finserv together changes the value of the two stakes by about ₹21,000 cr, more than two years of consolidated profit. That is why we value it on its holdings and use P/E only as a cross-check.' },
  ],
};
function A26rev() { return SA[SA.length - 1].invRev - SA[SA.length - 1].opex; }

const capital = {
  id: 'capital', nav: 'Where the cash goes', kicker: 'Capital allocation', title: 'Where the cash goes: a pass-through of group dividends, and a ₹16,333 cr bet on the insurers',
  blocks: [
    { p: 'BHIL\'s cash comes from dividends paid by Bajaj Auto, Bajaj Finserv and Maharashtra Scooters, plus interest on its own portfolio. Its stated policy is to pay out at least half of standalone distributable profit, and the FY26 annual report says it has raised distributions over the last four years (₹115, ₹123, ₹131, ₹93 and ₹195 a share for FY22-FY26). In FY26 it received ₹2,196 cr of group dividends and declared ₹2,170 cr (₹195 a share).' },
    { exhibit: { type: 'table', title: 'The big capital moves of FY25-FY26', head: ['When', 'Move', 'Amount (₹ cr)', 'Effect'], wide: [1, 3], rows: [
      ['FY25-FY26', 'Sold about ₹14,000 cr of financial investments (listed equities, bonds, funds) to meet the core-investment-company rules', '~14,000', 'Financial investments down from ₹14,842 cr to ₹2,025 cr; ₹471 cr of gains on debt in FY26'],
      ['6-Jun-2025', 'Sold 1.04 crore Bajaj Finserv shares in a block deal', n0(C.stakes.bajajFinserv.blockSale.proceeds), 'Bajaj Finserv stake 39.03% → 38.28%; ₹1,522 cr consolidated gain'],
      ['8-Jan-2026', 'Bought 17.56% each of Bajaj General and Bajaj Life from Allianz', n0(C.stakes.insurance.cost), 'Rose to 18.10% when the insurers bought back Allianz\'s last 3% (12-Mar-2026)'],
      ['31-Mar-2026', 'Insurance stakes carried at fair value', n0(C.stakes.insurance.fvMar26.total), '₹5,524 cr above cost after three months; level 3, no market price'],
      ['Jul-2026', 'Promoter group stays out of the ₹5,633 cr Bajaj Auto buyback at ₹12,000', '—', 'BHIL keeps its 9.55 crore Bajaj Auto shares; its percentage rises as other holders tender'],
    ], source: 'FY26 annual report (MD&A, notes 5 and 23); Business Today (23-Jun-2026)' } },
    { callout: '**Verdict on capital allocation: reasonable, but the cash stays in the group.** Dividends are passed on in good part, there is no debt and no lending to promoter companies. But the cash freed from the financial portfolio went into another unlisted Bajaj group stake at a price set between related parties. Minority holders own more of the group, not more cash.' },
  ],
};

const t26 = IT[IT.length - 1], t25 = IT[IT.length - 2];
const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: no debt, and stakes worth ₹${n0(t26.grand)} cr against a book of ₹${n0(t26.netWorth)} cr`,
  blocks: [
    { exhibit: { type: 'table', title: 'What BHIL holds, standalone (₹ crore, market value at 31 March)', head: ['', 'Mar-25', 'Mar-26', '₹ / share, Mar-26'], wide: [0], rows: [
      ['Bajaj Auto shares', n0(t25.bal), n0(t26.bal), n0(t26.bal / sh)], ['Bajaj Finserv shares', n0(t25.bfs), n0(t26.bfs), n0(t26.bfs / sh)], ['Maharashtra Scooters shares (51%)', n0(t25.msl), n0(t26.msl), n0(t26.msl / sh)],
      ['Bajaj General and Bajaj Life (18.10% each, fair value)', '—', n0(t26.insurance), n0(t26.insurance / sh)], ['Other group companies', n0(t25.otherGroup), n0(t26.otherGroup), n0(t26.otherGroup / sh)],
      ['Financial investments and properties', n0(t25.financial + t25.property), n0(t26.financial + t26.property), n0((t26.financial + t26.property) / sh)],
      { hl: true, cells: ['**Total at market value**', `**${n0(t25.grand)}**`, `**${n0(t26.grand)}**`, `**${n0(t26.grand / sh)}**`] }, ['Cost of these investments', n0(t25.cost), n0(t26.cost), n0(t26.cost / sh)],
      ['Standalone net worth (associates at cost)', n0(t25.netWorth), n0(t26.netWorth), n0(t26.netWorth / sh)],
    ], source: 'Annual reports FY25 and FY26 (MD&A tables 1 and 2; standalone balance sheet). No borrowings' } },
    { p: `The stock trades at ₹${n0(price)}. Consolidated book value is ₹${n0(A.bvps[A.bvps.length - 1])} a share (Mar-26), because the two big stakes are carried at cost plus BHIL\'s share of their retained profit, not at market. **The market value of what BHIL holds is about three times that.** Standalone, the stakes sit at their 2008 demerger cost: ₹1,906 cr for Bajaj Auto shares worth ₹${n0(t26.bal)} cr.` },
    { callout: '**Solvency is not the issue.** There is no debt and the company is not a lender. The questions for an outside shareholder are what discount to accept for holding Bajaj Auto and Bajaj Finserv through BHIL, and what the new insurance stakes are worth.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./BAJAJHLDNG.statements'));

if (require.main === module) {
  const B = require('./BAJAJHLDNG.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'BAJAJHLDNG', listing: 'NSE: BAJAJHLDNG · BSE: 500490', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
