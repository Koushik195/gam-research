// Authoring source for the Emmvee Photovoltaic Power initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (EMMVEE.research.js + part2-6, shared
// EMMVEE.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/EMMVEE.js  (runs EMMVEE.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'EMMVEE', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'EMMVEE.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/EMMVEE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('EMMVEE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./EMMVEE.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js EMMVEE, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const F26 = CO.fy26, IPO = CO.ipo;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 9x and EBITDA margin from 9% to 34% in three years: cells and DCR rules made Emmvee',
  blocks: [
    { p: `For most of its history Emmvee was a small module assembler: revenue of ₹${n0(A.sales[ix('FY20')])}-${n0(A.sales[ix('FY23')])} cr a year in FY20-23, with the EBITDA margin (excluding other income) falling to ${A.ebitdaMargin[ix('FY23')].toFixed(1)}% in FY23. Then three things happened together. Module lines grew from ~1 GW to 10.3 GW; a 2.94 GW TOPCon cell line started in FY24, so Emmvee could sell modules with Indian cells into government schemes that require them (DCR); and India's ALMM list kept imported modules out of most of the market. Revenue rose to ₹${n0(A.sales[ix('FY25')])} cr in FY25 and ₹${n0(A.sales[b])} cr in FY26 (+${Math.round(A.salesGrowth[b])}%), and the margin to ${A.ebitdaMargin[ix('FY25')].toFixed(1)}% and ${A.ebitdaMargin[b].toFixed(1)}%. Net profit went from ₹${n0(A.pat[ix('FY24')])} cr (FY24) to ₹${n0(A.pat[b])} cr (FY26), helped by lower interest after the IPO repaid ₹${n0(IPO.debtRepaymentCr)} cr of debt. Material cost fell from ${A.materialPct[ix('FY23')]}% of revenue (FY23) to ${A.materialPct[b]}% (FY26) as own cells replaced bought ones.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹618 cr (FY23) to ₹5,050 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: from 9% to 34%', unit: 'Operating EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹29 cr (FY24) to ₹1,082 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost: down to 55% of revenue', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'FY20', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 40, max: 90, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** FY26 and Q1FY27 were very likely close to peak margins. Emmvee is one of the few Indian makers with working TOPCon cells at the moment the ALMM-II cell rule started (Jun-2026), so it sells scarce DCR modules and merchant cells at a premium. That scarcity is temporary: rivals are building cell lines. We model the margin easing from 34% to {{F.ebitdaMargin.2|pct}} by FY29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital: the IPO cleared the debt; a ₹5,500 cr line and a wafer plant will bring it back',
  blocks: [
    { p: `Emmvee spent ₹${n0(sumR('capex', 'FY24', 'FY26'))} cr on fixed assets in FY24-26 against ₹${n0(sumR('cfo', 'FY24', 'FY26'))} cr of operating cash; borrowings rose to ₹${n0(A.borrowings[ix('FY25')])} cr at Mar-2025. The IPO (Nov-2025, ₹217 a share) raised ₹${n0(IPO.freshCr)} cr of new money (plus a ₹${n0(IPO.ofsCr)} cr offer for sale by the promoters); ₹${n0(IPO.debtRepaymentCr)} cr of the ₹${n0(IPO.netProceedsCr)} cr net proceeds repaid debt. The next step is bigger: a 6 GW integrated cell-and-module plant at Devanahalli costing ₹${n0(CO.capex.project6GW.cost)} cr (modules by Dec-2026, cells by Mar-2027) with a ₹${n0(CO.capex.project6GW.debt)} cr IREDA loan, and a 9 GW ingot-wafer plant (₹5,000-5,500 cr; 5 GW in FY29, 4 GW in FY30) that management says will be funded mostly from internal cash. ROE was ${Math.round(A.roe[b])}% in FY26 and ROCE (Screener) ${SCR.rows['ROCE %'].at(-1)}%; on our numbers ROE falls to {{F.roe.2|pct}} by FY29E as the new assets earn less than today's scarce cells.` },
    { pair: [
      { type: 'column', title: 'Capex ran ahead of operating cash in FY24-25; FY27-29E will be bigger', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 7% (FY24) to 45% (FY26)', unit: 'Return on capital employed (%)', x: RL, from: 'FY21', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY22-24', 'FY25-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY24')), n0(sumR('cfo', 'FY25', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY24')), n0(sumR('pat', 'FY25', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY24')), n0(sumR('capex', 'FY25', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Free cash flow**', ...[['FY22', 'FY24'], ['FY25', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z))}**`)] },
      ['Equity raised (IPO, net to the company)', '0', n0(IPO.netProceedsCr), n0(IPO.netProceedsCr)],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 note 44 (IPO net proceeds)' } },
    { callout: '**So what:** Emmvee has never produced meaningful free cash flow; the IPO, not operations, cleaned up the balance sheet. On our numbers capex of ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr in FY27-29E takes net debt back to ~₹{{F.treasury.2|num}} cr (negative = net debt) by Mar-2029. That is affordable at today\'s margins, much less so if the DCR premium collapses while the plants are being built.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: net debt near zero at Mar-2026, but inventory more than doubled',
  blocks: [
    { p: `At Mar-2026 Emmvee had ₹${n0(A.cash[b])} cr of cash and bank balances and ₹${n0(A.investments[b])} cr of investments against borrowings of ₹${n0(A.borrowings[b])} cr including ₹${n0(F26.leases)} cr of leases: net cash ₹${n0(A.cashAndInvestments[b] - A.borrowings[b])} cr (company net debt ₹${F26.netDebtCompany} cr, AR FY26). Borrowings were ₹${n0(A.borrowings[ix('FY25')])} cr a year earlier. Inventory more than doubled to ₹${n0(A.inventories[b])} cr (${A.inventoryDays[b]} days) and receivables rose to ₹${n0(A.receivables[b])} cr, while customer advances fell from ₹499 cr to ₹${F26.customerAdvances} cr: management says inventory now matches the higher run rate and that it holds extra raw material because of geopolitical risk (Q4FY26, Q1FY27 calls).` },
    { pair: [
      { type: 'column', title: 'Inventory doubled in FY26', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Cash conversion cycle: 136 days (FY25) to 159 days (FY26)', unit: 'Days', x: RL, from: 'FY21', series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Cash conversion cycle', values: SCR.rows['Cash Conversion Cycle'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Investments', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net cash; negative = net debt)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Gross block / CWIP', ...L5.map(l => `${n0(A.grossBlock[ix(l)])} / ${n0(A.cwip[ix(l)])}`), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26; GAM estimates for Mar-27E/28E' } },
    { callout: 'The IPO turned ₹1,484 cr of net debt (Mar-2025) into a small net cash position. On our numbers net debt returns to ~₹{{F.treasury.1|num}} cr (negative = net debt) by Mar-2028 as the 6 GW plant and the first wafer spending outrun operating cash; the IREDA loan is already sanctioned, so funding is not the issue. Working capital is: FY26 operating cash was only 12% of EBITDA.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founding family holds 80%; free float is only 20%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds hold most of the float; foreign funds under 3%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters steady at 80%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 85, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./EMMVEE.partA2'));

if (require.main === module) {
  const B = require('./EMMVEE.research');
  const report = {
    symbol: 'EMMVEE', listing: 'NSE: EMMVEE · BSE: 544608', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
