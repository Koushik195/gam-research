// Authoring source for the Ashok Leyland (ASHOKLEY) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener STANDALONE: the street's basis; the consolidated
// copy incl. Hinduja Leyland Finance is in research/screener-consolidated.json). Part B (ASHOKLEY.research.js + parts,
// shared ASHOKLEY.ctx.js) adds the research chapters. ASHOKLEY.mult.js first syncs the derived multiples into
// assumptions.json. Usage: node tools/authoring/ASHOKLEY.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ASHOKLEY', 'research');
// As-of guard (TCS/3MINDIA precedent): after a results update moves assumptions.asOf, tools/publish.js still runs this script;
// the 30-Sep-2026 initiation text must not be regenerated from the revised model.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ASHOKLEY: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From losses in FY21 to a record FY26: revenue ₹44K cr, EBITDA margin 13%',
  blocks: [
    { p: 'Ashok Leyland\'s numbers show the whole truck cycle. Standalone revenue fell from ₹29K cr in FY19 to ₹15.3K cr in FY21 as volumes halved (axle-load norms, the NBFC crisis, BS-VI and Covid), and the company lost money. It then nearly tripled to ₹44,007 cr in FY26 as volumes recovered to a record 220,437 vehicles. The bigger change is the margin: 3.5% in FY21, 8.1% in FY23, 12.0% in FY24 and 13.0% in FY26, on price discipline, cost cuts and a richer mix (LCVs, spares, power solutions, defence). EPS went from a loss to ₹6.07 (bonus-adjusted). Q1FY27 broke the streak: revenue +10% but EBITDA flat at ₹970 cr (10.1% margin) as steel and other commodities rose.' },
    { pair: [
      { type: 'column', title: 'Revenue: a near-tripling since FY21; we model +12%, +9%, +6%', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 3.5% (FY21) to 13.0% (FY26); 12.2-13.0% in our forecasts', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'The cycle in six years (standalone)', head: ['', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Vehicles sold (incl. exports)', '1,00,715', '1,28,326', '1,92,205', '1,94,685', '1,95,097', '2,20,437'],
      ['Revenue (₹ cr)', '15,301', '21,688', '36,144', '38,367', '38,753', '44,007'],
      ['EBITDA margin', '3.5%', '4.6%', '8.1%', '12.0%', '12.7%', '13.0%'],
      ['Net profit (₹ cr)', '−314', '542', '1,380', '2,618', '3,303', '3,566'],
      ['of which exceptional items after tax (₹ cr)', '–', '517', '78', '−14', '110', '−157'],
      ['EPS (₹, bonus-adjusted)', '−0.53', '0.92', '2.35', '4.46', '5.62', '6.07'],
    ], source: 'Screener.in standalone (P&L, exceptional items); volumes ICICI Direct (17-Aug-2026) and Q4FY26 call' } },
    { callout: '**Our view:** FY26 is a good-cycle year, not a normal one. The margin gain is partly structural (mix, a much lower break-even: management says 1,000-1,500 M&HCVs a month vs 6,000-7,000 before) and partly cyclical (volume leverage, pricing in a strong market). Q1FY27 showed how quickly commodities can take 100bp. We forecast {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, not the mid-teens management aspires to.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'High returns now, but cash keeps flowing to subsidiaries: ₹3K cr into Switch, more for HLF and OHM',
  blocks: [
    { p: 'The truck business needs little capital: capex was ₹400-500 cr a year in FY22-FY24 and ~₹1,000 cr in FY25-FY26 (1.3-2.5% of revenue); management guides ₹750-1,000 cr for FY27 and higher spending over the next two to three years (new platforms, EVs, a battery-pack plant near Chennai, a plant in Saudi Arabia). Suppliers fund working capital at year-end. Standalone ROE was 29-32% in FY24-FY26. We model capex of ₹1,000 / 1,150 / 1,250 cr and ROE of {{fin.roe.12|pct}} / {{fin.roe.13|pct}} / {{fin.roe.14|pct}} in FY27-29E. The weak spot is the subsidiaries: ₹3,000 cr has gone into Optare/Switch (Switch UK was shut in 2024), and the company still guarantees and is repaying ~GBP50 mn of Switch UK debt (₹633 cr); HLF, its housing arm and OHM will need more capital "on need".' },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cash from operations', ref: 'fin.cfo', fmt: 'num' }, { name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: high in the upcycle, near zero at the bottom', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ₹5.9K cr at Mar-26 (₹2.3K cr at Jun-26), plus ₹6.6K cr of subsidiaries at cost',
  blocks: [
    { p: 'Standalone borrowings (incl. leases) fell from ₹3,554 cr (Mar-22) to ₹1,195 cr (Mar-26). The company\'s own net cash (cash and liquid investments less debt) was ₹5,899 cr at Mar-26 but only ₹2,252 cr at Jun-26: CV working capital is seasonal (Q4 purchases are paid in April-May), so year-end figures flatter the average. Screener\'s treasury (₹12,461 cr at Mar-26) is larger because its investments also hold ~₹6.6K cr of subsidiaries and associates at cost: HLF ₹2,131 cr, Optare/Switch ₹3,130 cr, OHM ₹300 cr, Albonair ₹516 cr and others.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener standalone basis)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments (incl. subsidiaries at cost)', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets + CWIP', '{{A.fixedAssets.9|num}} + {{A.cwip.9|num}}', '{{A.fixedAssets.10|num}} + {{A.cwip.10|num}}', '{{A.fixedAssets.11|num}} + {{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co } },
    { callout: '**In the model:** the engine carries Screener\'s treasury (net cash plus subsidiaries at cost) and adds free cash flow after dividends; our sum of the parts replaces HLF\'s cost with its listed-proxy value and deducts the Switch UK debt AL will repay. **Off balance sheet:** guarantees of ₹633 cr (Switch UK) and ₹153 cr (Albonair GmbH); End-of-Life Vehicle (scrappage) obligations not yet provided for because the certificate price is not set.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Hinduja group 51.5% (about 40% of it pledged), foreign funds 20.7%, Indian institutions 15.8%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds sold in Q1FY27; Indian institutions bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters steady at 51.5%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21 – FY29E (standalone)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (exceptional items in actuals)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (standalone)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./ASHOKLEY.mult').syncMult();
  const B = fs.existsSync(path.join(__dirname, 'ASHOKLEY.research.js')) ? require('./ASHOKLEY.research') : null;
  const report = {
    symbol: 'ASHOKLEY', listing: 'NSE: ASHOKLEY · BSE: 500477', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Automobiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
