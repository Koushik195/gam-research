// Authoring source for the Waaree Energies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; net profit after minorities via
// WAAREEENER.patch.js). Part B (WAAREEENER.research.js + part2-6, shared WAAREEENER.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/WAAREEENER.js  (runs WAAREEENER.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'WAAREEENER', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'WAAREEENER.json');
// As-of guard (TCS precedent): after a results update moves assumptions.asOf, initiation.json stays frozen as published
// and the multiples are not re-derived (they change only with the update's stated reasons).
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('WAAREEENER: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./WAAREEENER.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js WAAREEENER, then this script again.'); process.exit(0); }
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
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 13x and EBITDA margin from 4% to 22% in four years: the ALMM era made Waaree',
  blocks: [
    { p: `Revenue was ~₹2,000 cr a year in FY20-21 at 4-5% EBITDA margins: Waaree was a module assembler buying imported cells. Since FY22 it has grown ${Math.round(cg('sales', 'FY22', 'FY26'))}% a year to ₹${n0(A.sales[b])} cr in FY26, and the operating EBITDA margin (excluding other income) rose to ${A.ebitdaMargin[ix('FY23')].toFixed(1)}% in FY23, ${A.ebitdaMargin[ix('FY25')].toFixed(1)}% in FY25 and ${A.ebitdaMargin[b].toFixed(1)}% in FY26. Three things did it: India's ALMM list of approved module makers (in force from 2022) and customs duty kept imported modules out of most government-linked projects; exports to the US, where UFLPA and FEOC rules favour non-Chinese supply, paid $0.25-0.26/Wp (Q1FY27 call); and from FY26 Waaree's own 5.4 GW cell line let it sell DCR modules at a large premium. Net profit after minorities rose from ₹${n0(A.pat[ix('FY22')])} cr to ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[ix('FY22')].toFixed(2)} to ₹${A.eps[b].toFixed(2)}). Material cost fell from 81% of revenue (FY22) to ${A.materialPct[b]}% (FY26) as bought-in cell and material costs fell faster than selling prices and own cells replaced bought ones.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,000 cr to ₹26,500 cr in five years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: from 4% to 22%', unit: 'Operating EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 26, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit after minorities: ₹76 cr (FY22) to ₹3,711 cr (FY26)', unit: 'Net profit attributable (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost: 81% to 62% of revenue', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'FY20', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 50, max: 90, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** FY26 was close to a peak of policy-driven profitability: protected domestic prices, a US market starved of Chinese supply, and a cell line that made Waaree one of few DCR suppliers. Each of those rents is now being competed or legislated away (ALMM-II cell capacity is tripling, US duties on Indian modules). Q1FY27 (14.4% adjusted margin) showed how fast margins move when they do.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'From asset-light assembler to a ₹31,500 cr capex programme: returns will fall before they rise',
  blocks: [
    { p: `Waaree spent ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr on fixed assets in FY22-26 against ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr of operating cash; the IPO (₹3,600 cr fresh issue, Oct-2024) and ~₹1,000 cr private placements in FY23 and FY24 funded the gap. The announced programme is ₹${n0(CO.capex.total)} cr, of which ₹${n0(CO.capex.deployedJun26)} cr was deployed by Jun-2026 and ₹${n0(CO.capex.balance)} cr remains for FY27-29 (cells, ingot-wafers, glass, BESS, T&D, IPP, electrolysers). ROE was ${Math.round(A.roe[ix('FY24')])}% in FY24 and ${Math.round(A.roe[b])}% in FY26 and ROCE (Screener) ${SCR.rows['ROCE %'].at(-1)}%; on our numbers ROE falls to {{F.roe.1|pct}} in FY28E as the new assets earn below the module business and depreciation triples. Dividend: ₹${F26.dps} a share for FY26 (~1.5% of EPS).` },
    { pair: [
      { type: 'column', title: 'Capex has run ahead of operating cash since FY25', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 52% (FY23) to 38% (FY26)', unit: 'Return on capital employed (%)', x: RL, from: 'FY21', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY22-24', 'FY25-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY24')), n0(sumR('cfo', 'FY25', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit (after minorities)', n0(sumR('pat', 'FY22', 'FY24')), n0(sumR('pat', 'FY25', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY24')), n0(sumR('capex', 'FY25', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Free cash flow**', ...[['FY22', 'FY24'], ['FY25', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z))}**`)] },
      ['Equity raised (placements, IPO, ESOPs)', n0(2044), n0(532 + 3600), n0(2044 + 532 + 3600)],
    ], source: 'Screener.in cash flow (consolidated); equity raised: Screener "proceeds from shares" FY23-24 and FY26, AR FY26 note 62 (IPO fresh issue, FY25)' } },
    { callout: '**So what:** the free-cash-flow story has flipped. FY23-24 produced cash; FY25-26 consumed it, and FY27-29 will consume more (₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr of capex on our numbers). A QIP of up to ₹10,000 cr is approved; management says it waits for "the right time".' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ₹4,500 cr at Mar-2026, but most of the cash is margin money; inventory doubled',
  blocks: [
    { p: `At Mar-2026 Waaree had ₹${n0(A.cash[b])} cr of cash and bank balances (of which ₹${n0(F26.marginMoney)} cr was held as margin money or government-grant receivable, AR FY26) and ₹${n0(A.investments[b])} cr of investments, against borrowings of ₹${n0(A.borrowings[b])} cr including ₹${n0(F26.leases)} cr of leases: net cash ₹${n0(A.cashAndInvestments[b] - A.borrowings[b])} cr. Minority interests on the balance sheet were ₹${n0(F26.nci)} cr. Inventory more than doubled to ₹${n0(A.inventories[b])} cr (${A.inventoryDays[b]} days) and receivables to ₹${n0(A.receivables[b])} cr; customer advances and contract liabilities (₹5,191 cr) still fund much of the working capital. Net debt to equity was −0.08x at Jun-2026 (company) with ~₹7,000 cr of cash.` },
    { pair: [
      { type: 'column', title: 'Inventory doubled in FY26', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Cash conversion cycle: 38 days (FY25) to 84 days (FY26)', unit: 'Days', x: RL, from: 'FY21', series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Cash conversion cycle', values: SCR.rows['Cash Conversion Cycle'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (owners)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances (incl. margin money)', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Investments', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net cash)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Gross block / CWIP', ...L5.map(l => `${n0(A.grossBlock[ix(l)])} / ${n0(A.cwip[ix(l)])}`), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26; GAM estimates for Mar-27E/28E (before any QIP)' } },
    { callout: 'On our numbers net cash falls to ₹{{F.treasury.1|num}} cr by Mar-2028 before any equity raise, as ₹16,000 cr of capex in two years outruns operating cash. That is manageable, but it ends the net-cash era, and the margin-money balance means usable cash is smaller than the headline.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Doshi family 64%; foreign funds up from 1% to 9% since listing',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds bought after listing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters steady at 64%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./WAAREEENER.partA2'));

if (require.main === module) {
  const B = require('./WAAREEENER.research');
  const report = {
    symbol: 'WAAREEENER', listing: 'NSE: WAAREEENER · BSE: 544277', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
