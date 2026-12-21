// Authoring source for the GMR Airports initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit and EPS put on the
// owners' basis by GMRAIRPORT.patch.js). Part B (GMRAIRPORT.research.js + part2-6, shared GMRAIRPORT.ctx.js / ctx2.js)
// adds the research chapters. GMRAIRPORT.val.js first writes the derived EV/EBITDA multiple into assumptions.json.
// FY15-FY21 include the energy and urban-infrastructure businesses demerged in Feb-2022: charts start at FY22.
// Usage: node tools/authoring/GMRAIRPORT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GMRAIRPORT', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GMRAIRPORT.json'), 'utf8'));
const MOD = MODEL.annual, F = MODEL.forecast.F;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2022 && `${p.slice(4, 8)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const at = (k, fy) => MOD[k][ix(fy)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo: sum('cfo', 'FY22', 'FY26'), cx: sum('capex', 'FY22', 'FY26'), aq: sum('acquisitions', 'FY22', 'FY26'), dv: Math.abs(sum('dividendsPaid', 'FY22', 'FY26')), int: sum('interest', 'FY22', 'FY26') };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
// Charts FY22-FY29E with values arrays (fin.interest does not exist)
const YH = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], YX = [...YH, ...F.years];
const ser = k => [...YH.map(y => at(k, y)), ...F[k]];
const use26 = Math.round((at('interest', 'FY26') + at('dep', 'FY26')) / at('ebitda', 'FY26') * 100);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'EBITDA up 2.5 times since FY22 on the Delhi tariff reset and duty free; interest and depreciation still take almost all of it',
  blocks: [
    { p: `Since the energy and urban-infrastructure businesses were demerged (Feb-2022) the listed company has been an airports company. Revenue went from ₹${n0(at('sales', 'FY22'))} cr in FY22 (a Covid year) to ₹${n0(at('sales', 'FY26'))} cr in FY26, and EBITDA (Screener basis, before other income) from ₹${n0(at('ebitda', 'FY22'))} cr to ₹${n0(at('ebitda', 'FY26'))} cr. FY26 was the step: Delhi's fourth-control-period tariff (from 16-Apr-2025) more than doubled its aero revenue, and GAL took over the Delhi and Hyderabad duty-free shops (Jul-Sep 2025). Below EBITDA the picture is thin: in FY26 finance cost (₹${n0(at('interest', 'FY26'))} cr) and depreciation (₹${n0(at('dep', 'FY26'))} cr) took ${use26}% of EBITDA, and profit to owners was ₹${n0(at('pat', 'FY26'))} cr (EPS ₹${at('eps', 'FY26').toFixed(2)}), its first annual profit in the twelve years of Screener history.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹2,300 cr (FY22) to ₹5,800 cr (FY26); our FY27-29E ₹6,100-8,200 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: YX, series: [{ name: 'EBITDA', values: ser('ebitda'), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit to owners: losses until FY25, small profits from FY26', unit: 'Net profit to owners (₹ crore)', x: YX, series: [{ name: 'Net profit', values: ser('pat'), fmt: 'num' }], labels: 'all', source: SRC.co + '. Screener "Profit for EPS" (after minorities and exceptional items).' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 26-39% since FY23, rising as tariffs reset', unit: 'EBITDA margin (%)', x: YX, series: [{ name: 'EBITDA margin', values: ser('ebitdaMargin'), fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: SRC.co + '. FY22 (50%) was flattered by Covid-era cost cuts and low revenue-share payments.' },
      { type: 'column', title: 'Finance cost and depreciation took more than all of EBITDA until FY26', unit: '₹ crore', x: YX, series: [{ name: 'Finance cost', values: ser('interest'), fmt: 'num' }, { name: 'Depreciation', values: ser('dep'), fmt: 'num' }, { name: 'EBITDA', values: ser('ebitda'), fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** EBITDA is now large enough to cover interest (1.5x in FY26), but not yet interest and depreciation together with a comfortable margin. Profit to owners depends on three swing items: other income (treasury and JV share), exceptional items and the minorities\' 26% of Delhi and Hyderabad. We forecast EBITDA +7% in FY27E (Hyderabad traffic and tariff weak), then +15% a year, and profit to owners of ₹400-1,500 cr over FY27-29E: small against a market value above ₹1 lakh crore.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Five years of building: capex ran ahead of operating cash in FY23-FY25; the gap was borrowed',
  blocks: [
    { p: `Over FY22-FY26 GAL generated ₹${n0(cash.cfo)} cr of operating cash and spent ₹${n0(cash.cx)} cr on capex (Delhi phase 3A, Hyderabad expansion, Mopa, Bhogapuram) and ₹${n0(cash.aq)} cr on investments in airports abroad and JVs; it paid ₹${n0(cash.int)} cr of finance cost (P&L basis) and only token dividends (₹${n0(cash.dv)} cr, to minority holders of subsidiaries). Return on capital was low while the new terminals were being built and tariffs had not caught up: ROCE ${RR('ROCE %').join('% / ')}% in FY22-FY26 (Screener). FY27 capex guidance is ₹1,400-1,500 cr (JM Financial, 28-May-2026), the lowest in years, so FY27 should be the first year that operating cash clearly covers capex.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex above cash flow in FY23-FY25', unit: '₹ crore', x: YH, series: [{ name: 'Cash from operations', values: YH.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Capex', values: YH.map(y => at('capex', y)), fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 4-7% until FY25, 12% in FY26 after the tariff reset', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went, FY22-FY26 (₹ crore)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Five years'], rows: [
      ['Cash from operations', ...YH.map(y => n0(at('cfo', y))), n0(cash.cfo)],
      ['Capex (fixed assets purchased)', ...YH.map(y => n0(at('capex', y))), n0(cash.cx)],
      ['Investments in airports and JVs', ...YH.map(y => n0(at('acquisitions', y))), n0(cash.aq)],
      { hl: true, cells: ['**Left before interest**', ...YH.map(y => `**${n0(at('cfo', y) - at('capex', y) - at('acquisitions', y))}**`), `**${n0(cash.cfo - cash.cx - cash.aq)}**`] },
      ['Finance cost (P&L)', ...YH.map(y => n0(at('interest', y))), n0(cash.int)],
    ], source: 'Screener.in cash flow and P&L (consolidated). Finance cost includes interest on the ADP FCCB, lease interest and FX/derivative costs; the cash paid differs from the P&L charge.' } },
    { callout: '**The capital question:** a regulated airport earns a return set by AERA on its regulatory asset base (Hyderabad CP4: a 12.56% WACC on an average base of ₹6,300-7,800 cr, ICICI Securities 27-Aug-2026), and the tariff rises only once new assets are commissioned. Bhogapuram (~₹5,000 cr invested by JM Financial\'s count, 28-May-2026; aero charges under a moratorium to FY35) and Nagpur earn little in their first years. The return on the group\'s capital therefore depends on Delhi\'s non-aero income and land, which are outside the regulated till.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt about ₹36,600 cr (6.4x FY26 EBITDA) and negative book equity: the equity is a thin slice of the enterprise`,
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(at('borrowings', 'FY26'))} cr on Screener (incl. ₹1,087 cr of leases and the ₹2,879 cr ADP FCCB), against ₹${n0(at('cash', 'FY26'))} cr of cash and ₹${n0(at('investments', 'FY26'))} cr of investments (JVs abroad at book, deposits and liquid funds). That is net debt of ₹${n0(at('netDebt', 'FY26'))} cr on our basis; the company quotes ~₹34,000 cr, excluding the FCCB and netting more deposits. Equity attributable to owners was negative (₹${n0(at('netWorth', 'FY26'))} cr on Screener; −₹2,480 cr in the AR): two decades of losses and the 2024 merger accounting. Minorities (AAI, the Telangana government, others) were ₹931 cr at book. CARE upgraded the company to A+ (Positive) in Q1FY27, and management targets net debt below 4x EBITDA in 18-24 months (JM Financial, 28-May-2026).` },
    { pair: [
      { type: 'column', title: 'Net debt: up every year since FY22 with the build-out', unit: 'Net debt (₹ crore)', x: YH, series: [{ name: 'Net debt', values: YH.map(y => at('netDebt', y)), fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases and the FCCB less cash and investments (Screener).' },
      { type: 'line', title: 'Receivable days: 15-30 since FY22 (airlines pay quickly)', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (to owners)', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases and FCCB', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (JVs, deposits, funds)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Two promoters hold 67%: the GMR group and Groupe ADP; foreign funds up from 15% to 22% since the merger',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters up to 67% at the 2024 merger; foreign funds rebuilt since', unit: '% of shares', x: MODEL.shareholding.periods, series: [{ name: 'Promoters', values: MODEL.shareholding.rows.Promoters, fmt: 'pct' }, { name: 'FIIs', values: MODEL.shareholding.rows.FIIs, fmt: 'pct' }, { name: 'DIIs', values: MODEL.shareholding.rows.DIIs, fmt: 'pct' }, { name: 'Public', values: MODEL.shareholding.rows.Public, fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 6.8 lakh shareholders, down from 8.7 lakh in 2024', unit: 'Number of shareholders', x: MODEL.shareholding.periods, series: [{ name: 'Shareholders', values: MODEL.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit and EPS to owners; FY15-FY21 include businesses demerged in 2022)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, before other income)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 800 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. JV share and exceptional items)' },
      { key: 'interest', name: 'Finance cost (incl. FX and derivatives)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const vr = require('./GMRAIRPORT.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'GMRAIRPORT.research.js')) ? require('./GMRAIRPORT.research') : null;
  const report = {
    symbol: 'GMRAIRPORT', listing: 'NSE: GMRAIRPORT · BSE: 532754', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Infrastructure & Transport',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
