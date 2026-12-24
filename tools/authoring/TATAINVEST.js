// Authoring source for the Tata Investment Corporation initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated (Simto Investment 100% subsidiary; Tata Asset Management, Tata Trustee, Amalgamated Plantations as
// associates); FY15-FY17 dropped and Tax % / payout re-aligned by TATAINVEST.patch.js. Part A (this file): chapters on reported
// financials. Part B: TATAINVEST.research.js. Usage: node tools/authoring/TATAINVEST.js
const X = require('./TATAINVEST.ctx');
const { fs, path, RD, C, A, SA, SQ, MB, n0, n1, price } = X;
const F6 = C.fy26, Q1 = C.q1fy27, DV = C.dividends.perShare, FYS = SA.map(a => a.fy), MD = Object.keys(MB).filter(k => /^\d/.test(k)).sort();
const SRC = 'Screener.in (consolidated); annual reports FY21-FY26; GAM Research';

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Profit is dividends plus Tata AMC; the gains on the portfolio never pass through it',
  blocks: [
    { p: `Consolidated profit was ₹${n0(F6.consolidated.pat)} cr in FY26 (EPS ₹${n1(F6.consolidated.eps)}), up 39%. It is made of dividends received (₹${n0(F6.standalone.dividend)} cr standalone), interest (₹${n0(F6.standalone.interest)} cr), gains on mutual funds and trusts (₹${n0(F6.standalone.fvGain)} cr) and the share of associates\' profit (₹${n0(F6.consolidated.associates)} cr, almost all Tata Asset Management). **Gains on selling shares never reach profit.** Under Ind AS they go through other comprehensive income straight to reserves: ₹${n0(F6.standalone.realisedToRE)} cr after tax in FY26. And the change in the value of the shares it keeps, which is what matters, was a loss of ₹${n0(-F6.standalone.oci)} cr in FY26.` },
    { pair: [
      { type: 'stacked', title: 'Revenue is dividends and interest; associates add a growing slice', unit: '₹ crore', x: FYS, series: [{ name: 'Revenue (dividends, interest, fund gains, rent)', values: SA.map(a => Math.round(a.rev)), fmt: 'num' }, { name: 'Other income (mostly share of associates)', values: SA.map(a => Math.round(a.otherIncome)), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'column', title: 'EPS: ₹8.6 in FY26, ₹{{F.eps.0|num}} in FY27E', unit: 'EPS (₹, per Re1 share)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (split-adjusted); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'What the portfolio is worth swings far more than profit', unit: 'Investments at market and estimated value, 31 March (₹ crore)', x: MD.map(d => 'Mar-' + d.slice(2, 4)), series: [{ name: 'Portfolio', values: MD.map(d => Math.round(MB[d].portfolio)), fmt: 'num' }], labels: 'all', source: 'Annual reports FY21-FY26 (MD&A, summarised portfolio)' },
      { type: 'column', title: 'Dividend per share', unit: '₹ per Re1 share', x: Object.keys(DV), series: [{ name: '₹ a share', values: Object.values(DV), fmt: 'n1' }], labels: 'all', source: 'Annual reports FY21-FY26 (₹24, 55, 48, 28, 27 before the Oct-2025 1:10 split; ₹3.40 for FY26)' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Costs', ...SQ.map(q => n0(q.expenses))], ['Other income (associates)', ...SQ.map(q => n0(q.otherIncome))], { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in consolidated quarterly results. Dividends arrive mostly in Q1 and Q2' } },
    { p: `**Q1FY27 (June 2026).** Consolidated profit ₹${n1(Q1.consolidated.pat)} cr (EPS ₹${n1(Q1.consolidated.eps)}), against ₹${n1(Q1.consolidated.patQ1FY26)} cr a year ago. Standalone, dividends rose 51% to ₹${n0(Q1.standalone.dividend)} cr and profit 18% to ₹${n1(Q1.standalone.pat)} cr, but fund gains turned to a ₹${n0(-Q1.standalone.fvGain)} cr loss. The number that matters was below the line: the shares it holds rose ₹${n0(Q1.standalone.fvOci)} cr in value before tax, and total equity reached ₹${n0(Q1.standalone.te)} cr (₹${n1(Q1.standalone.tePerShare)} a share).` },
    { callout: `**So what:** profit is about 1.4% of what Tata Investment owns. A 10% move in its listed holdings changes their value by about ₹${n0(X.listed / 10)} cr, seven years of profit. That is why we value it on its holdings and use P/E only as a cross-check.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Where the cash goes', kicker: 'Capital allocation', title: 'Where the cash goes: dividends in, 40% paid out, the rest recycled into a wider portfolio',
  blocks: [
    { p: `The cash comes from dividends and interest, plus what it raises by selling shares. FY26 dividends paid out were ₹${n0(C.dividends.fy26Total)} cr (₹3.40 a share), against ₹${n0(F6.standalone.dividend)} cr of dividends received. The rest is reinvested. The portfolio is less concentrated than it was: 91 investee companies at March 2026 against 81 a year earlier, with new positions in banks, FMCG, insurers and pharma, and seven lines sold out (${C.exitedFY26.map(s => s.replace(/ Limited| \(.*\)/g, '')).join(', ')}). Tata Investment also took up a rights issue at Tata Capital before its October 2025 listing (8.19 crore to 8.29 crore shares).` },
    { exhibit: { type: 'table', title: 'Capital moves that changed the numbers', head: ['When', 'Move', 'Effect'], wide: [1, 2], rows: [
      ['FY2019', 'Buyback of ₹450 cr', 'Share count 5.51 crore to 5.06 crore (₹10 shares); the last buyback'],
      ['FY22-FY26', 'Dividends of ₹5.5, ₹4.8, ₹2.8, ₹2.7 and ₹3.4 a share', 'Payout fell from over 100% of EPS (FY22) to about 40%'],
      ['FY26', 'Tata Capital rights issue; Tata Capital listed in Oct-2025', 'Moved from unquoted to quoted; ₹2,533 cr at Mar-26'],
      ['Oct-2025', '1:10 share split (record date 14-Oct-2025)', '50.6 crore shares of Re1; no change in value'],
      ['Jul-2026', 'FY26 final dividend ₹3.40 paid (record date 10-Jun-2026)', `₹${n0(C.dividends.fy26Total)} cr; deducted in our as-of value`],
    ], source: 'Annual reports FY19-FY26; Q1FY27 results (note 6)' } },
    { callout: '**Verdict on capital allocation: conservative and minority-friendly, but passive.** No debt, a steady dividend, no loans to group companies. But it pays out less than half of what it earns, has not bought back shares since 2019, and keeps adding to the Tata companies that also own it.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: no debt; ₹${n0(MB['2026-03-31'].portfolio)} cr of investments against ₹${n0(MB['2026-03-31'].te)} cr of equity after deferred tax`,
  blocks: [
    { exhibit: { type: 'table', title: 'Standalone, 31 March (₹ crore)', head: ['', ...MD.map(d => 'Mar-' + d.slice(2, 4))], rows: [
      ['Investments at market or estimated value', ...MD.map(d => n0(MB[d].portfolio))], ['Deferred tax on unrealised gains', ...MD.map(d => n0(MB[d].dtl))],
      { hl: true, cells: ['**Total equity (after tax)**', ...MD.map(d => `**${n0(MB[d].te)}**`)] }, ['Total equity per share (₹, per Re1 share)', ...MD.map(d => n1(MB[d].te / 50.5953))],
      ['Consolidated net worth (associates at equity value)', ...MD.map(d => n0(MB[d].cons))],
    ], source: 'Annual reports FY21-FY26 (MD&A, balance sheets, note 7.17); tatainvestment.com/nav' } },
    { p: `Because listed shares are carried at market under Ind AS, book value here is almost the same as the value of the portfolio, unlike Bajaj Holdings where the big stakes sit at cost. The gap is deferred tax: ₹${n0(MB['2026-03-31'].dtl)} cr at March 2026 that would be due only if the shares were sold. The stock trades at ₹${n0(price)}, against ₹${n1(MB['2026-03-31'].te / 50.5953)} of total equity a share at March 2026 and ₹${n1(Q1.standalone.tePerShare)} at June 2026.` },
    { callout: '**Solvency is not the issue.** There are no borrowings and only about ₹1,000 cr of bonds, funds and deposits to manage. The question for a buyer is the price paid for the portfolio, not the balance sheet.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./TATAINVEST.statements'));

if (require.main === module) {
  const B = require('./TATAINVEST.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'TATAINVEST', listing: 'NSE: TATAINVEST · BSE: 501301', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
