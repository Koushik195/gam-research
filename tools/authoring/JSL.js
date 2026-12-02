// Authoring source for the Jindal Stainless initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; minorities ~₹91 cr, so no patch;
// FY22 onward restated for the JSL Hisar merger). Part B (JSL.research.js + part2-6, shared JSL.ctx.js) adds the research
// chapters. JSL.val.js first writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/JSL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JSL', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JSL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY22 onward restated for the JSL Hisar merger), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY22', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY22', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY22', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')), cfi2: Math.abs(sum('cfi', 'FY24', 'FY26')) };
const roce = RR('ROCE %');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A merged company since FY22: revenue ₹32,700 → ₹43,000 cr, EBITDA ₹3,600-5,500 cr a year',
  blocks: [
    { p: `Jindal Stainless reported ₹${n0(MOD.sales[ix('FY21')])} cr of revenue in FY21 as a stand-alone company; from FY22 the numbers are restated to include JSL Hisar (merged with an appointed date of 1-Apr-2020), so FY21 and FY22 are not comparable. Since the merger revenue went from ₹${n0(MOD.sales[ix('FY22')])} cr (FY22) to ₹${n0(MOD.sales[ix('FY26')])} cr (FY26) on volumes up from 1.67 MT to 2.57 MT, while revenue per tonne fell from ₹1,96,000 to ₹1,67,000 with nickel. EBITDA (Screener basis, before other income) peaked at ₹${n0(MOD.ebitda[ix('FY22')])} cr in the FY22 boom, then ran at ₹${n0(MOD.ebitda[ix('FY23')])} cr, ₹${n0(MOD.ebitda[ix('FY24')])} cr, ₹${n0(MOD.ebitda[ix('FY25')])} cr and ₹${n0(MOD.ebitda[ix('FY26')])} cr. Profit: ₹${n0(MOD.pat[ix('FY22')])} cr, then ₹${n0(MOD.pat[ix('FY23')])}-${n0(MOD.pat[ix('FY26')])} cr a year. The driver is EBITDA per tonne: ₹30,500 at the FY22 peak, ₹18,800-21,400 over FY23-26, ₹22,874 in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹5,090 cr at the FY22 peak, ₹3,600-5,500 cr since; our FY27-29E ₹5,850-6,930 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY19-FY21 JSL alone.' },
      { type: 'column', title: 'Net profit: ₹2,100-3,200 cr a year since the merger', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 10-13% outside the FY22 boom', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
      { type: 'column', title: 'Revenue follows volume and the nickel price', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** stainless margins are steadier than carbon steel\'s (no iron-ore or coking-coal cycle; costs are scrap, nickel and ferrochrome that pass through to prices with a lag), but they are not fixed. On Screener\'s basis JSL earned ₹20,324 (FY23), 20,744, 18,832 and 21,365 (FY26) a tonne; ₹22,874 in Q1FY27 as prices rose with nickel. Management guided ₹18,000-20,000 for H1FY27. We assume ₹21,500 for FY27E and ₹21,000 for FY28-29E: about the FY23-26 average plus a richer cold-rolled mix, with no anti-dumping duty in the base.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Expansion paid from cash: ROCE 18-22% since the merger, net debt ~₹3,000 cr',
  blocks: [
    { p: `Over FY22-FY23 JSL generated ₹${n0(cash.cfo1)} cr of operating cash and spent ₹${n0(cash.cx1)} cr on fixed assets; over FY24-FY26 ₹${n0(cash.cfo2)} cr against ₹${n0(cash.cx2)} cr of fixed-asset capex and ₹${n0(cash.cfi2)} cr of investing outflow in all (Chromeni, Rathi, the Indonesian stakes, Jajpur expansion), plus ₹${n0(cash.dv2)} cr of dividends. Melt capacity went from 1.9 MTPA (Jajpur 1.1 + Hisar 0.8) to 4.2 MTPA including 1.2 MTPA in Indonesia. Returns held up: ROCE ${roce.slice(-5).join('% / ')}% in FY22-FY26 (Screener), above a ~12% cost of capital in every year. Next: ~₹2,600 cr in FY27 (HRAP and CRAP at Jajpur, cold rolling at Hisar and Kharagpur) and an undecided Maharashtra greenfield (eventual 4 MTPA).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex 30-95% of operating cash', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 18-22% since FY23, 44% in the FY22 boom', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over (acquisitions, stakes, debt)**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Acquisitions and investments in associates (Indonesia) sit in investing cash flow, outside capex.' } },
    { callout: '**The capital question:** JSL has earned its cost of capital through the cycle since the merger, and its expansions (Jajpur melt to 2.2 MTPA, Indonesia, cold rolling) were funded with little new debt. The next leg, a 4 MTPA coastal greenfield in Maharashtra, would be the largest project in its history; nothing was priced or approved by 30-Sep-2026.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ₹3,000 cr (0.5x EBITDA); inventory is the big working-capital item',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr (company figure ₹6,242 cr; ₹6,649 cr at Jun-2026), against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and bank balances and ₹${n0(MOD.investments[ix('FY26')])} cr of investments, of which ₹1,180 cr are associates at equity value (PT Cosan Metal, the nickel pig iron smelter; renewable-power SPVs). Net debt on the company's definition was ₹3,040 cr (0.55x EBITDA) at Mar-26 and ₹2,950 cr (0.53x) at Jun-26; credit rating AA/Positive. Inventory is large (₹${n0(MOD.inventories[ix('FY26')])} cr, ~120 days) because nickel and scrap are bought ahead; trade payables (₹8,266 cr) fund most of it. Goodwill of ₹1,247 cr comes from the merger and the Chromeni and Rathi acquisitions. Standalone contingent liabilities are small (₹629 cr, AR FY26 note 41).` },
    { pair: [
      { type: 'column', title: 'Net debt (after cash and investments): ~₹2,000-3,100 cr since the merger', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments.' },
      { type: 'line', title: 'Inventory days 108-132; payables fund most of it', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (associates and other)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '; company debt from the Q4FY26 and Q1FY27 presentations.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jindal family 62%, foreign funds ~20%, Indian institutions ~7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters edged up to 62%; foreign funds ~20-21%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 2.1 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; FY22 onward restated for the merger)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. associates; Screener nets exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./JSL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'JSL.research.js')) ? require('./JSL.research') : null;
  const report = {
    symbol: 'JSL', listing: 'NSE: JSL · BSE: 532508', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
