// Authoring source for the Graphite India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; GRAPHITE.patch.js puts net profit on
// the after-minorities basis). Part B (GRAPHITE.research.js + part2-6, shared GRAPHITE.ctx.js) adds the research chapters.
// GRAPHITE.val.js first writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/GRAPHITE.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GRAPHITE', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/GRAPHITE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GRAPHITE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GRAPHITE.json'), 'utf8')).annual;
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && p.slice(4, 8) >= '2017' && `${p.slice(4, 8)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const at = (k, fy) => MOD[k][ix(fy)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY20', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY20', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY20', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const roce = RR('ROCE %');
const adj = fy => SEG.find(a => a.fy === fy);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `One boom and seven lean years: operating EBITDA ₹${n0(at('ebitda', 'FY19'))} cr in FY19, between a loss and ₹${n0(at('ebitda', 'FY22'))} cr since; our FY27-29E ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr`,
  blocks: [
    { p: `Graphite India's numbers are a picture of the electrode cycle. In FY19, when a global shortage pushed prices to several times normal, revenue was ₹${n0(at('sales', 'FY19'))} cr and operating EBITDA ₹${n0(at('ebitda', 'FY19'))} cr (a ${n0(at('ebitdaMargin', 'FY19'))}% margin). Prices then fell back. Since FY20 revenue has stayed between ₹${n0(at('sales', 'FY21'))} cr and ₹${n0(at('sales', 'FY23'))} cr and operating EBITDA between a loss of ₹${n0(-at('ebitda', 'FY21'))} cr (FY21) and ₹${n0(at('ebitda', 'FY22'))} cr (FY22). Reported EBITDA flatters FY25-26: the company wrote inventory down by ₹292 cr in FY24 and released ₹215 cr of that in FY25 and ₹66 cr in FY26, so EBITDA before those entries was ~₹${n0(adj('FY24').ebitdaAdj)} cr in FY24, ~₹${n0(adj('FY25').ebitdaAdj)} cr in FY25 and ~₹${n0(adj('FY26').ebitdaAdj)} cr in FY26. Net profit held up better (₹${n0(at('pat', 'FY25'))} cr in FY25, ₹${n0(at('pat', 'FY26'))} cr in FY26) because other income from ~₹4,000 cr of treasury added ₹${n0(at('otherIncome', 'FY25'))} cr and ₹${n0(at('otherIncome', 'FY26'))} cr; FY24's ₹${n0(at('pat', 'FY24'))} cr includes a ₹954 cr land-sale gain.` },
    { pair: [
      { type: 'column', title: `Operating EBITDA: ₹${n0(at('ebitda', 'FY19'))} cr in the FY19 boom, ₹${n0(at('ebitda', 'FY26'))} cr in FY26; we forecast a recovery, not a boom`, unit: 'Operating EBITDA (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: treasury income kept it positive in most lean years', unit: 'Net profit after minorities (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY24 includes the ₹771 cr after-tax Bengaluru land gain.' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 64% in FY19, −11% to +15% since; we assume 15-21%', unit: 'Operating EBITDA margin (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -20, max: 70, source: SRC.co },
      { type: 'column', title: 'Other income: a third of pre-tax profit in a normal year, most of it in a lean one', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY24 includes the ₹954 cr land gain in Screener\'s other income.' },
    ] },
    { callout: '**Our view:** the operating business has earned very little for seven years; the treasury carried the profit. FY27 is the first year since FY22 where we expect the electrode business itself to earn a normal margin, and Q1FY27 (17.1% reported, ~14.4% before a write-down release) is the evidence. It is a cyclical recovery that depends on prices GIL does not set.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `The FY19 windfall is still in the bank; returns on capital have been ${roce.slice(-4).join('% / ')}% in FY23-FY26`,
  blocks: [
    { p: `Over FY20-FY23 GIL generated ₹${n0(cash.cfo1)} cr of operating cash (largely the FY19 receivables and inventory turning into cash), spent only ₹${n0(cash.cx1)} cr on fixed assets and paid ₹${n0(cash.dv1)} cr of dividends. Over FY24-FY26 it generated ₹${n0(cash.cfo2)} cr, spent ₹${n0(cash.cx2)} cr and paid ₹${n0(cash.dv2)} cr, and banked ~₹790 cr from the Bengaluru land sale. The result is ₹${n0(at('investments', 'FY26') + at('cash', 'FY26'))} cr of cash and investments against ₹${n0(at('borrowings', 'FY26'))} cr of debt at Mar-2026. ROCE (Screener) has been ${roce.slice(-4).join('% / ')}% in FY23-FY26, because the operating business earned little and the capital base is half treasury. That is now changing: the 25,000 t electrode expansion, renewables and a proposed ₹34.5 bn anode plant (Emkay's report of the 15-Sep-2026 investor roadshow) would put the cash to work for the first time since FY19.` },
    { pair: [
      { type: 'column', title: 'Capex has been small next to operating cash', unit: '₹ crore', x: 'A.labels', from: 'FY18', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 119% in FY19, single digits in most years since', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 120, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY20-23', 'FY24-26', 'Seven years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: cash and investments at the end', `${n0(at('cash', 'FY23') + at('investments', 'FY23'))} (Mar-23)`, `${n0(at('cash', 'FY26') + at('investments', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); FY24 investing cash flow also includes the ~₹986 cr land-sale consideration (AR FY25 note 52).' } },
    { callout: '**The capital question:** the anode plan alone (₹34.5 bn) is close to 90% of today\'s net cash, in a market where China supplies ~97% (management, as reported by Emkay). Management calls its approach "calibrated" and plans a mix of debt and internal cash. We do not model the anode build-out or any profit from it; if it goes ahead at full size, net cash turns into net debt within three years and the valuation has to carry a large unproven asset.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & treasury', kicker: 'Balance sheet', title: `Net cash ₹3,939 cr at Jun-2026, about a quarter of the market value; much of it is marked to market through profit`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr (working capital and export credit) against ₹${n0(at('cash', 'FY26'))} cr of cash and ₹${n0(at('investments', 'FY26'))} cr of investments: net cash ₹${n0(-at('netDebt', 'FY26'))} cr (company: ₹3,767 cr; ₹3,939 cr at Jun-2026). The investments are a portfolio: ₹2,346 cr of mutual funds, ₹343 cr of venture-capital funds, ~₹490 cr of bonds, perpetual bonds and corporate deposits, ₹290 cr of unlisted National Stock Exchange shares, ~₹365 cr of listed equities and InvITs (Escorts Kubota, Sumitomo Chemical India, National Highways Infra Trust and others), ₹164 cr of GrafTech shares and the ₹30 cr Godi India associate. ₹3,634 cr is carried at fair value through profit and loss, so market moves go straight into other income. Inventory is the big working-capital item (₹${n0(at('inventories', 'FY26'))} cr; electrodes take about two months to make). ICRA rates the company AA+/Stable.` },
    { pair: [
      { type: 'column', title: 'Net debt (negative = net cash): net cash every year since FY15', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY18', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings less cash and investments.' },
      { type: 'line', title: 'Inventory days: 321 at Mar-26 (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (treasury, GrafTech, associate)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Inventory write-down to net realisable value', '37', '328', '113', '47'],
    ], source: SRC.co + '; write-downs from AR FY24 and FY25 note 51 and the Q4FY26 presentation.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Bangur family 65.3%, institutions ~16%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters steady at 65.34%; foreign investors 4-7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~197,000 at Jun-2026, down from ~230,000', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'Operating EBITDA', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 40 } },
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
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./GRAPHITE.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'GRAPHITE.research.js')) ? require('./GRAPHITE.research') : null;
  const report = {
    symbol: 'GRAPHITE', listing: 'NSE: GRAPHITE · BSE: 509488', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
