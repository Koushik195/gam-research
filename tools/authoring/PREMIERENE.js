// Authoring source for the Premier Energies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; net profit after minorities via
// PREMIERENE.patch.js). Part B (PREMIERENE.research.js + part2-6, shared PREMIERENE.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/PREMIERENE.js  (runs PREMIERENE.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PREMIERENE', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'PREMIERENE.json');
if (require.main === module && require('./PREMIERENE.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js PREMIERENE, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit after minorities), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const F26 = CO.fy26;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 10x and EBITDA margin from 4% to 30% in four years: cells and the DCR rules made Premier',
  blocks: [
    { p: `Premier was a small, loss-making cell and module maker until FY23: revenue ₹${n0(A.sales[ix('FY22')])} cr in FY22 at a ${A.ebitdaMargin[ix('FY22')].toFixed(1)}% EBITDA margin and net losses in FY22-23. Since then revenue has grown ${Math.round(cg('sales', 'FY22', 'FY26'))}% a year to ₹${n0(A.sales[b])} cr in FY26, and the operating EBITDA margin (excluding other income) rose to ${A.ebitdaMargin[ix('FY24')].toFixed(1)}% in FY24, ${A.ebitdaMargin[ix('FY25')].toFixed(1)}% in FY25 and ${A.ebitdaMargin[b].toFixed(1)}% in FY26, well above Waaree Energies' 22%. Three things did it: India's ALMM list and customs duties shut most imported modules out; DCR schemes (PM Surya Ghar rooftop, PM-KUSUM, CPSU) require Indian cells, which few companies could make; and Premier was one of the few with working cell lines (2 GW Mono PERC, then 1.2 GW TOPCon in Jun-2025). Net profit after minorities went from a loss to ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[b].toFixed(2)}). Material cost fell from ${A.materialPct[ix('FY23')]}% of revenue (FY23) to ${A.materialPct[b]}% (FY26).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹743 cr (FY22) to ₹7,824 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: from 4% to 30%', unit: 'Operating EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit after minorities: losses in FY22-23, ₹1,510 cr in FY26', unit: 'Net profit attributable (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost: 82% to 60% of revenue', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'FY20', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 50, max: 90, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** FY25-26 margins were earned in a window when DCR demand far exceeded Indian cell supply. That window is closing slowly, not suddenly: rivals\' cell lines are taking longer to ramp than announced (Q1FY27 call), but they are coming. We expect the margin to drift down from ~30% towards the mid-20s as the 7 GW line fills and others catch up.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'From a 2 GW cell maker to a ₹12,000 cr programme: returns stay high but fall as capex triples',
  blocks: [
    { p: `Premier spent ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr on fixed assets in FY22-26 against ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr of operating cash; GEF Capital's convertible debentures (pre-IPO) and the IPO (₹1,291 cr fresh issue, Sep-2024) funded the gap. The programme now under way is ~₹12,000 cr over FY26-28 (FY26 ₹${n0(A.capex[b])} cr; ₹5,100 cr planned in FY27): the 7 GW TOPCon cell line at Naidupeta (~₹3,000 cr, ~35% below the industry's cost per GW, company), 10 GW of ingot-wafers, BESS, inverters, frames and Transcon's 10 GVA plant. ROE was ${Math.round(A.roe[ix('FY25')])}% in FY25 and ${Math.round(A.roe[b])}% in FY26 and ROCE (Screener) ${SCR.rows['ROCE %'].at(-1)}%; on our numbers ROE falls to {{F.roe.1|pct}} in FY28E as depreciation triples. Dividend: ₹${F26.dps} a share for FY26.` },
    { pair: [
      { type: 'column', title: 'Capex jumped to ₹3,000 cr in FY26, ahead of operating cash', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 4% (FY22) to 41% (FY25) and 33% (FY26)', unit: 'Return on capital employed (%)', x: RL, from: 'FY21', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY22-24', 'FY25-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY24')), n0(sumR('cfo', 'FY25', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit (after minorities)', n0(sumR('pat', 'FY22', 'FY24')), n0(sumR('pat', 'FY25', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY24')), n0(sumR('capex', 'FY25', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Free cash flow**', ...[['FY22', 'FY24'], ['FY25', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z))}**`)] },
      ['Equity raised (Screener "proceeds from shares")', n0(178), n0(1247 + 8), n0(178 + 1247 + 8)],
    ], source: 'Screener.in cash flow (consolidated; FY25 equity = IPO fresh issue net of costs, ESOP trust); AR FY26 note 44' } },
    { callout: '**So what:** FY25 was the one year of strong free cash; FY26 burned ₹1,700 cr and FY27-28 will burn more (₹{{F.capex.0|num}} / {{F.capex.1|num}} cr of capex on our numbers). Management targets debt/EBITDA of 1.5x or less and has a ₹5,000 cr equity enabling resolution, but says there is no concrete plan to raise primary capital.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From net cash at Mar-2025 to net debt of ₹1,642 cr at Jun-2026, with more to come',
  blocks: [
    { p: `At Mar-2026 Premier had ₹${n0(A.cash[b])} cr of cash and bank balances and ₹${n0(A.investments[b])} cr of investments (incl. the Transcon associate stake), against borrowings of ₹${n0(A.borrowings[b])} cr including ₹${n0(F26.leases)} cr of leases. The company's net debt was ₹${n0(F26.netDebtCompany)} cr at Mar-2026 and ₹${n0(CO.q1fy27.netDebt)} cr at Jun-2026 (debt/equity 0.86x at Mar-2026). Inventory rose to ₹${n0(A.inventories[b])} cr (${A.inventoryDays[b]} days; stock built ahead of the new module line and the Middle East disruption, management said); customer advances of ₹${n0(F26.customerAdvances)} cr fund part of it. Ratings: CRISIL A+/A1, CARE A+.` },
    { pair: [
      { type: 'column', title: 'Inventory up 54% in FY26', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Cash conversion cycle: 78 days (FY25) to 115 days (FY26)', unit: 'Days', x: RL, from: 'FY21', series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Cash conversion cycle', values: SCR.rows['Cash Conversion Cycle'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (owners)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Investments', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash / (net debt) (forecasts: engine)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Gross block / CWIP', ...L5.map(l => `${n0(A.grossBlock[ix(l)])} / ${n0(A.cwip[ix(l)])}`), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26; GAM estimates for Mar-27E/28E (before any equity raise)' } },
    { callout: 'On our numbers net debt rises to ~₹{{F.treasury.1|num}} cr (shown as a negative) by Mar-2028, about 1.3x FY28E EBITDA: within management\'s 1.5x ceiling, but it ends the net-cash balance sheet the IPO created and makes an equity raise more likely than management\'s words suggest.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 58% after a May-2026 block sale; domestic funds up from 7% to 18% since listing',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds bought what the promoters and GEF sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 64% to 58% in Jun-2026', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./PREMIERENE.partA2'));

if (require.main === module) {
  const B = require('./PREMIERENE.research');
  const report = {
    symbol: 'PREMIERENE', listing: 'NSE: PREMIERENE · BSE: 544238', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
