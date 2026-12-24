// Authoring source for the Cholamandalam Financial Holdings initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: STANDALONE (the holdco's own dividends, costs and balance sheet); FY15-FY20 dropped, depreciation, Tax % and payout fixed by
// CHOLAHLDNG.patch.js. The consolidated copy (research/screener-consolidated.json) feeds the consolidated tables and the P/E
// cross-check through CHOLAHLDNG.ctx.js. Part A (this file): chapters on reported financials. Part B: CHOLAHLDNG.research.js.
// Usage: node tools/authoring/CHOLAHLDNG.js
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CHOLAHLDNG.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'CHOLAHLDNG', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CHOLAHLDNG: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./CHOLAHLDNG.ctx');
const { fs, path, RD, C, SA, SQ, n0, n1, n2, sh, price, ps, CS, X0, pCifc, eps } = X;
const F6 = C.fy26, Q1 = C.q1fy27, DV = C.dividends.perShare, FYS = SA.map(a => a.fy), NWS = C.netWorthHistory;
const SRC = 'Screener.in (standalone); annual reports FY21-FY26; GAM Research';
const CEPS = [2021, 2022, 2023, 2024, 2025, 2026].map(y => eps[y]);

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Two sets of books: a ₹70 cr holdco, and a ₹2,441 cr share of the group',
  blocks: [
    { p: `**Standalone** (what the holdco itself earns): income ₹${n2(F6.standalone.income)} cr in FY26: dividends ₹${n2(F6.standalone.dividend)} cr (almost all from Cholamandalam Investment and Finance, CIFCL), interest ₹${n2(F6.standalone.interest)} cr and service income ₹${n2(F6.standalone.service)} cr. Costs were ₹${n2(F6.standalone.expenses)} cr, tax ₹${n2(F6.standalone.tax)} cr, profit ₹${n2(F6.standalone.pat)} cr (EPS ₹${n2(F6.standalone.eps)}). **Consolidated** (CIFCL and Chola MS line by line): profit ₹${n0(F6.consolidated.pat)} cr, of which ₹${n0(F6.consolidated.minority)} cr belongs to the other shareholders of CIFCL and Chola MS, leaving **₹${n0(F6.consolidated.attributable)} cr for CFHL\'s owners (EPS ₹${n2(F6.consolidated.eps)}, +12%)**.` },
    { pair: [
      { type: 'column', title: 'Standalone income: CIFCL\'s dividend, and little else', unit: 'Standalone revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: SA.map(a => Math.round(a.rev)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Consolidated EPS (CFHL\'s share of the group) grew 24% a year', unit: 'Consolidated EPS attributable to owners (₹)', x: FYS, series: [{ name: 'EPS', values: CEPS.map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in consolidated; FY26 annual report (₹130.01)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Where consolidated profit comes from (100% basis)', unit: 'Profit after tax by company (₹ crore, Ind AS)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'CIFCL', values: [F6.contrib.fy25.cifcl, F6.contrib.cifcl, Q1.consolidated.contribQ1FY26.cifcl, Q1.consolidated.contrib.cifcl], fmt: 'num' }, { name: 'Chola MS', values: [F6.contrib.fy25.cms, F6.contrib.cms, Q1.consolidated.contribQ1FY26.cms, Q1.consolidated.contrib.cms], fmt: 'num' }], labels: 'none', source: 'Q1FY27 investor presentation p6 (others: −₹3 cr, ₹12 cr, ₹3 cr, ₹5 cr)' },
      { type: 'column', title: 'And what CFHL pays out', unit: 'Dividend per share (₹)', x: Object.keys(DV), series: [{ name: '₹ a share', values: Object.values(DV), fmt: 'n2' }], labels: 'all', source: 'Annual reports FY21-FY26. FY26 final ₹1.30 paid by 12-Sep-2026 (record date 7-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Standalone quarterly results (₹ crore, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Income', ...SQ.map(q => n1(q.revenue))], ['Costs', ...SQ.map(q => n1(q.expenses))], { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n1(q.pat)}**`)] },
    ], source: 'Screener.in standalone quarterly results (Q1FY26 and Q1FY27 from the Q1FY27 presentation). CIFCL\'s final dividend lands in Q2, its interim in Q4' } },
    { p: `**Q1FY27 (June 2026).** Consolidated profit ₹${n0(Q1.consolidated.pat)} cr (+42%), EPS attributable ₹${n2(Q1.consolidated.eps)} against ₹${n2(Q1.consolidated.epsQ1FY26)}: CIFCL earned ₹${n0(Q1.consolidated.contrib.cifcl)} cr (+46%) while Chola MS earned ₹${n0(Q1.consolidated.contrib.cms)} cr under Ind AS (₹${C.cms.q1fy27.pat} cr under IGAAP, −20%, combined ratio ${C.cms.q1fy27.cor}%). Standalone income was only ₹${n2(Q1.standalone.income)} cr, because no dividend falls due in the June quarter.` },
    { callout: `**So what:** CFHL\'s own profit is about 0.3% of what its stakes are worth. A 10% move in CIFCL\'s share price changes the value of the stake by about ₹${n0(pCifc.value / 10)} cr, 86 years of standalone profit. That is why we value it on its holdings and use consolidated P/E only as a cross-check.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Where the cash goes', kicker: 'Capital allocation', title: 'Where the cash goes: CIFCL\'s dividend in, about a third paid out, the rest kept as deposits',
  blocks: [
    { p: `CFHL\'s cash is CIFCL\'s dividend (about ₹2 a share on 37.29 crore shares, ₹${n0(F6.standalone.dividend)} cr in FY26) plus ₹10 cr of service income. It pays its own shareholders ₹1.30 a share (₹24 cr), about a third of standalone profit; the rest builds up as bank deposits (₹111 cr of other assets at March 2026). Chola MS has paid CFHL no dividend in FY25-FY26 and has needed no capital for 13 years (₹442 cr invested in total). CFHL did not put money into CIFCL\'s October 2023 QIP, so its stake has drifted from 45.47% (March 2021) to 43.74% (June 2026).` },
    { exhibit: { type: 'table', title: 'Capital moves that changed the numbers', head: ['When', 'Move', 'Effect'], wide: [1, 2], rows: C.history.map(h => [h.when, h.event, h.detail || '']), source: 'Annual reports FY21-FY26; NSE circular (Sep-2017); Business Standard (Dec-2015); our CHOLAFIN report' } },
    { callout: '**Verdict on capital allocation: tidy but passive.** No debt, no loans to the family, a small and steady dividend, and as a core investment company it must keep 90% of its assets in group companies. It has never bought back shares or passed on more than a sliver of the value it holds.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: ₹${n0(NWS.standalone.Jun26)} cr of book, against stakes worth about ₹${n0((pCifc.value + X.pCms.value) / 1000)},000 cr`,
  blocks: [
    { exhibit: { type: 'table', title: 'Book value, 31 March (₹ crore)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Jun-26'], rows: [
      ['Standalone net worth (stakes at cost)', ...['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Jun26'].map(k => n0(NWS.standalone[k]))],
      ['Consolidated net worth (CIFCL and Chola MS consolidated)', ...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(k => n0(NWS.consolidated[k])), '—'],
      ['Cost of CIFCL, Chola MS and CMSRSL stakes', ...Array(6).fill(n0(C.structure.costOfStakes))],
      { hl: true, cells: ['**CIFCL stake at market (30-Sep-2026)**', '', '', '', '', '', `**${n0(pCifc.value)}**`] },
    ], source: 'Annual reports FY22-FY26; Q1FY27 presentation p7; NSE close' } },
    { p: `The CIFCL stake cost ₹${n0(C.structure.stakes.cifcl.cost)} cr and is worth ₹${n0(pCifc.value)} cr at the 30-Sep-2026 close of ₹${n0(X0.CHOLAFIN)}: ₹${n0(ps(pCifc.value))} for each CFHL share, against a share price of ₹${n0(price)}. The RBI\'s "adjusted net worth" for core investment companies, which counts part of that market gain, was ₹${n0(Q1.regulatory.adjustedNetworth)} cr at June 2026; the capital ratio is ${n0(Q1.regulatory.capitalRatio)}% against a 30% minimum.` },
    { callout: '**Solvency is not the issue.** There are no borrowings (the last ₹50 cr was repaid in FY24) and 99.8% of assets are group shares. The question for a buyer is what discount to accept for holding CIFCL through CFHL.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./CHOLAHLDNG.statements'));

if (require.main === module) {
  const B = require('./CHOLAHLDNG.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'CHOLAHLDNG', listing: 'NSE: CHOLAHLDNG · BSE: 504973', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
