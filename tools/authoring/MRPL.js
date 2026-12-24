// Authoring source for the Mangalore Refinery & Petrochemicals initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; EPS on 175.26 cr shares, no patch
// needed). Part B (MRPL.research.js + part2-6, shared MRPL.ctx.js) adds the research chapters. MRPL.val.js first writes
// the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/MRPL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MRPL', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'MRPL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const e = fy => n0(MOD.ebitda[ix(fy)]), p = fy => n0(MOD.pat[ix(fy)]);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'EBITDA of ₹700-7,900 cr in six years: a refining-margin business, nothing smoothed',
  blocks: [
    { p: `MRPL's revenue follows the crude price (₹31,959 cr in FY21, ₹1.09 lakh cr in FY23, ₹88,667 cr in FY26, net of excise), so revenue growth says little. What matters is the gross refining margin (GRM): the gap between what its products fetch and what its crude costs. EBITDA was ₹${e('FY21')} cr in FY21 (GRM US$3.9/bbl), ₹${e('FY22')} cr in FY22, ₹${e('FY23')} cr in FY23, ₹${e('FY24')} cr in FY24 (GRM US$10.4), ₹${e('FY25')} cr in FY25 (US$4.5) and ₹${e('FY26')} cr in FY26 (US$9.2). Profit went ₹${p('FY21')} → ${p('FY22')} → ${p('FY23')} → ${p('FY24')} → ${p('FY25')} → ${p('FY26')} cr; FY26's ₹1,925 cr is after a ~₹661 cr one-off tax charge on moving to the lower tax regime. With ~₹15,000 cr of debt, a US$1/bbl swing in GRM (about ₹1,000-1,100 cr of EBITDA) moves profit by about half.` },
    { pair: [
      { type: 'column', title: 'EBITDA swings between ~₹700 and ~₹7,900 cr', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: losses in FY20-21, ₹56 cr in FY25, ₹1,925 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: −6% to 9%; mid-cycle ~5-6%', unit: 'EBITDA margin (%), on net sales', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -8, max: 12, source: SRC.co },
      { type: 'column', title: 'Revenue tracks crude, not volumes', unit: 'Net sales (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** there is no "normal" year for a pure refiner; the right base is a cycle average. Over FY22-FY26 MRPL earned ~₹3,370 of EBITDA per tonne of crude processed (₹1,270 in FY25, ₹4,730 in FY24). We forecast ₹3,300/t for FY27E (Q1 was ~₹2,975/t as the export duty capped the war-time cracks) and ₹3,400/t for FY28-29E: the five-year average, not the war-time peak.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capex, so cash goes to debt: but working capital decides the year',
  blocks: [
    { p: `Over FY24-FY26 MRPL generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on capex and ₹${n0(cash.dv2)} cr on dividends; over FY21-FY23 ₹${n0(cash.cfo1)} cr, ₹${n0(cash.cx1)} cr and ₹${n0(cash.dv1)} cr. Unlike the oil marketers, MRPL has no big project under way: management guides ~₹1,500 cr a year of capex (Q3FY26 call), on retail outlets and depots, a 20 KLPD bio-ATF unit (₹364 cr), a 200 TPA iso-butyl benzene demo plant (₹69 cr) and upkeep. A Phase IV "crude to chemicals" complex (₹30,000-40,000 cr reported) is not sanctioned; the 15 → 18 MMTPA refinery expansion was shelved. So free cash flow repays debt, which fell from ₹24,062 cr (Mar-21) to ₹12,687 cr (Mar-24) and then rose to ₹15,341 cr (Mar-26, incl. leases) as crude prices doubled inventories. ROE: ${n0(MOD.roe[ix('FY24')])}% in FY24, ${n0(MOD.roe[ix('FY25')])}% in FY25, ${n0(MOD.roe[ix('FY26')])}% in FY26.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex small, cash swings with working capital', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: −1% in FY21, 26% in FY24, 4% in FY25', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: -20, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings incl. leases at the end', '16,939 (Mar-23)', '15,341 (Mar-26)', ''],
    ], source: 'Screener.in cash flow (consolidated). FY21 capex includes buying ONGC\'s stake in OMPL (₹6,858 cr capex and long-term investment, AR ten-year table).' } },
    { callout: '**The capital question:** MRPL has the opposite problem to BPCL: no growth projects, but a balance sheet that swells with the crude price. When crude rose in early 2026, inventories went from ₹7,727 cr to ₹14,428 cr in a year and debt from ₹9,290 cr (Dec-25) to ₹14,334 cr (Mar-26), funded by short-term and dollar loans; it unwinds when crude falls. A petrochemical complex would change the story, but it is not sanctioned.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ~₹14,700 cr at Mar-26, about 1x equity, after crude doubled inventories',
  blocks: [
    { p: 'At Mar-2026 borrowings were ₹14,334 cr excluding leases (AR note 22): non-convertible debentures ₹3,259 cr, dollar working-capital ECBs ₹4,716 cr (₹4,500 cr locked until 2028 per the Q3 call), working-capital loans and export packing credit ₹5,196 cr, demand loans ₹390 cr, Government of Karnataka deferred payments and interest-free loan ₹514 cr, foreign-currency term loans ₹258 cr; plus ₹1,007 cr of leases (the ISPRL rock-cavern storage lease added ₹812 cr). Cash was only ₹611 cr. Debt had fallen to ₹9,290 cr in Dec-2025 before the war pushed crude up; inventories went from ₹7,727 cr to ₹14,428 cr. Debt/equity 1.01x; interest cover (EBITDA ÷ finance cost) 7.1x in FY26 vs 2.5x in FY25. Contingent liabilities ~₹1,580 cr (AR note 45), incl. a ₹617 cr customs claim on reformate imports under appeal.' },
    { pair: [
      { type: 'column', title: 'Net debt: ₹24,000 cr (Mar-21) → ₹12,600 cr (Mar-24) → ₹14,700 cr (Mar-26)', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments.' },
      { type: 'line', title: 'Inventory days 25 → 67: working capital follows crude', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and equivalents', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '. Debt split: AR FY26 note 22. Dec-25 debt from the Q3FY26 call.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: ONGC 71.63%, HPCL 16.96%; only 11.4% floats',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds 1.3% → 3.4% → 2.2%; Indian institutions below 1%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 4.8 lakh shareholders, mostly retail', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue (net of excise)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, 175.3 cr shares)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (Q1FY27 incl. ~₹470 cr exceptional)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') {
  console.log('MRPL: model is past the initiation as-of; initiation.json and valuation multiples left unchanged (frozen text).');
} else if (require.main === module) {
  require('./MRPL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'MRPL.research.js')) ? require('./MRPL.research') : null;
  const report = {
    symbol: 'MRPL', listing: 'NSE: MRPL · BSE: 500109', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, Gas & Consumable Fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
