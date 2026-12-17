// Authoring source for the Sun TV Network initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated). Part B (SUNTV.research.js + part2-6, shared
// SUNTV.ctx.js / ctx2.js) adds the research chapters. Usage: node tools/authoring/SUNTV.js (runs SUNTV.val.js first; if multiples
// change, rebuild with node src/model.js SUNTV and re-run).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SUNTV', 'research');
if (require.main === module && require('./SUNTV.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js SUNTV, then this script again.'); process.exit(0); }
const X = require('./SUNTV.ctx');
const { C, A, F, F26, AS, M, n0, n1, b, ix, SA, yr, shares, RP } = X;
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = 'Screener.in (consolidated); GAM Research';
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], at = (k, l) => A[k][ix(l)];
const OI = C.otherIncomeFY26, BS = C.balanceMar26;
const netCash = l => at('cash', l) + at('investments', l) - at('borrowings', l);
const ebit = l => at('ebitda', l) - at('dep', l);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 5% a year since FY22, operating profit down: the margin fell from 64% to 50%',
  blocks: [
    { p: `Revenue grew from ₹${n0(at('sales', 'FY22'))} cr in FY22 to ₹${n0(A.sales[b])} cr in FY26, ${n1(cg('sales', 'FY22', 'FY26'))}% a year. Almost all of the increase came from cricket: franchise income rose from ₹${n0(yr('FY22').cricket)} cr to ₹${n0(yr('FY26').cricket)} cr when the IPL's new media-rights cycle began in 2023. Advertising fell from ₹${n0(yr('FY22').ad)} cr to ₹${n0(yr('FY26').ad)} cr; subscription rose from ₹${n0(yr('FY22').sub)} cr to ₹${n0(yr('FY26').sub)} cr.` },
    { p: `EBITDA did not grow: ₹${n0(at('ebitda', 'FY22'))} cr in FY22, ₹${n0(A.ebitda[b])} cr in FY26. The margin fell from ${n1(at('ebitdaMargin', 'FY22'))}% to ${n1(A.ebitdaMargin[b])}% because cricket earns a lower margin than television (${Math.round(yr('FY26').cricketProfit / yr('FY26').cricket * 100)}% in FY26), programme costs rose (₹${n0(F26.programRights)} cr of programme rights in FY26 against ₹344 cr in FY24) and advertising, which is nearly all profit, shrank. **EBITDA here is before the amortisation of films and programme rights**, which is a real, recurring cost: after depreciation and amortisation, operating profit fell from ₹${n0(ebit('FY22'))} cr to ₹${n0(ebit('FY26'))} cr.` },
    { pair: [
      { type: 'column', title: 'Revenue: +5% a year FY22-26, led by cricket', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'EBITDA margin: 69% in FY19, 50% in FY26', unit: 'EBITDA margin (%, before amortisation of films and rights)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 75, source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'From EBITDA to net profit (₹ crore)', head: ['', ...L5], rows: [
      ['EBITDA (Screener basis)', ...L5.map(l => n0(at('ebitda', l)))],
      ['Depreciation and amortisation (films, programme rights, equipment)', ...L5.map(l => n0(at('dep', l)))],
      { hl: true, cells: ['**Operating profit after amortisation**', ...L5.map(l => `**${n0(ebit(l))}**`)] },
      ['Other income (treasury; net of exceptional items)', ...L5.map(l => n0(at('otherIncome', l)))],
      ['Profit before tax', ...L5.map(l => n0(at('pbt', l)))],
      { hl: true, cells: ['**Net profit**', ...L5.map(l => `**${n0(at('pat', l))}**`)] },
      ['Other income as % of profit before tax', ...L5.map(l => Math.round(at('otherIncome', l) / at('pbt', l) * 100) + '%')],
    ], source: 'Screener.in; GAM calculations' } },
    { callout: `**So what:** the television business earns less than it did four years ago. Net profit held near ₹1,650-1,900 cr until FY25 only because treasury income more than doubled (₹${n0(at('otherIncome', 'FY22'))} cr to ₹${n0(at('otherIncome', 'FY25'))} cr) and cricket income jumped. In FY26 both helped less and profit fell to ₹${n0(A.pat[b])} cr. Other income is now about a quarter of profit before tax.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & payouts', kicker: 'Capital allocation', title: 'Capital allocation: a third paid out, the rest piled up or spent on cricket and films',
  blocks: [
    { p: `In FY22-FY26 the business produced ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr of cash from operations. ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr went into films, programme rights, equipment and the UK cricket team (₹${n0(1184.99)} cr in FY26); ₹${n0(sumR('dividendsPaid', 'FY22', 'FY26'))} cr was paid as dividends. Cash and investments rose from ₹${n0(netCash('FY21'))} cr to ₹${n0(netCash('FY26'))} cr net of leases.` },
    { pair: [
      { type: 'column', title: 'Dividends paid have drifted down since FY24', unit: '₹ crore', x: L5, series: [{ name: 'Dividends paid', values: L5.map(l => at('dividendsPaid', l)), fmt: 'num' }, { name: 'Net profit', values: L5.map(l => at('pat', l)), fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow' },
      { type: 'line', title: 'ROCE: 42% in FY19, 16% in FY26', unit: 'Return on capital employed (%)', x: A.labels.slice(-9), series: [{ name: 'ROCE', values: A.roce.slice(-9), fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ...[['Cash from operations', 'cfo'], ['Net profit', 'pat'], ['Capex (films, rights, equipment; FY26 includes the UK team)', 'capex'], ['Dividends paid', 'dividendsPaid']].map(([t, k]) => [t, n0(sumR(k, 'FY22', 'FY23')), n0(sumR(k, 'FY24', 'FY26')), n0(sumR(k, 'FY22', 'FY26'))]),
      { hl: true, cells: ['**Left over (before treasury income received)**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow' } },
    { callout: `**So what:** return on capital has fallen from above 40% to ${n0(A.roce[b])}% mostly because cash earning 6-7% is now two-thirds of net worth. The company paid ₹${n1(F26.dpsFY25)} a share for FY25 and ₹${n1(F26.dps)} for FY26, about 35% of profit, and has no stated payout policy. The promoter owns 75%, so he receives three-quarters of any dividend (₹${n0(RP.dividendToPromoter)} cr in FY26); the choice to retain cash is his. We assume a ${AS.payout[0]}% payout and no buyback.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(netCash('FY26'))} cr of net cash, a third of the market value`,
  blocks: [
    { p: `At 31-Mar-2026 the group held ₹${n0(at('investments', 'FY26'))} cr of investments (₹${n0(BS.currentInvestments)} cr current, mostly debt mutual funds and bonds) and ₹${n0(at('cash', 'FY26'))} cr of cash and deposits. There is no bank debt; lease liabilities were ₹${n0(at('borrowings', 'FY26'))} cr. The stated policy is to hold only AAA-rated instruments and no equity or property. Net cash is ₹${n0(netCash('FY26') / shares)} a share against a price of ₹${n0(M.price.last)}.` },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(at('netWorth', l))), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Cash and bank deposits', ...L5.map(l => n0(at('cash', l))), '', ''],
      ['Investments (bonds, debt funds; small JV stake)', ...L5.map(l => n0(at('investments', l))), '', ''],
      ['Lease liabilities', ...L5.map(l => n0(at('borrowings', l))), '', ''],
      { hl: true, cells: ['**Net cash and investments**', ...L5.map(l => `**${n0(netCash(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Fixed and intangible assets (films, rights, franchise right)', ...L5.map(l => n0(at('fixedAssets', l))), '{{F.netBlock.0|num}}', '{{F.netBlock.1|num}}'],
      ['Work in progress (films under production)', ...L5.map(l => n0(at('cwip', l))), '', ''],
      ['Trade receivables', ...L5.map(l => n0(at('receivables', l))), '', ''],
    ], source: 'Screener.in; AR FY26; GAM estimates' } },
    { p: `**Receivables are slow.** Trade receivables were ₹${n0(BS.receivables)} cr, ${n0(A.debtorDays[b])} days of revenue (${n0(at('debtorDays', 'FY24'))} days in FY24). ₹${n0(106.44 + 28.38)} cr of that was due from two promoter-controlled distributors. **Fixed assets jumped in FY26** because the UK franchise right (₹${n0(BS.franchiseRightLeeds)} cr, not amortised) was added and two big films were in production (₹${n0(BS.intangiblesUnderDevelopment)} cr). Commitments to buy film and programme rights were ₹${n0(BS.contentCommitments)} cr; disputed tax claims not provided for were ₹${n0(BS.contingentTax)} cr.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: one man holds 75%; the foreign holding has fallen',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign holding has fallen; domestic institutional holding has risen', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'Exchange shareholding patterns, Screener.in' },
      { type: 'column', title: 'Promoter: 75% throughout, the legal maximum', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'Exchange shareholding patterns, Screener.in' },
    ] },
  ],
};

if (require.main === module) {
  const B = require('./SUNTV.research');
  const report = {
    symbol: 'SUNTV', listing: 'NSE: SUNTV · BSE: 532733', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Media & Entertainment',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: require('./SUNTV.partA2').statements }),
    statementNotes: B.statementNotes,
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
module.exports = { financials, capital, balance, ownershipBase };
