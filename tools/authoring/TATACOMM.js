// Authoring source for the Tata Communications initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit on the attributable basis via
// TATACOMM.patch.js: implied shares 28.50 cr = actual). Part B (TATACOMM.research.js + part2-6, shared TATACOMM.ctx.js) adds the
// research chapters. TATACOMM.val.js first syncs revenue growth / margin from the business-line build and the dividend payouts,
// and writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/TATACOMM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TATACOMM', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'TATACOMM.json'), 'utf8')), MOD = MODEL.annual;
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', dp: 'Company investor data pack (22-Jul-2026)' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY22', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY22', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY22', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const sg = fy => SG.find(a => a.fy === fy), FYS = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue +45% since FY21, EBITDA +13%: acquisitions bought growth, not profit',
  blocks: [
    { p: `Revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr (FY21) to ₹${n0(MOD.sales[ix('FY26')])} cr (FY26), but most of the jump came in FY24-FY25 when The Switch (May-2023) and Kaleyra (Oct-2023) joined. EBITDA barely moved: ₹${FYS.map(f => n0(MOD.ebitda[ix(f)])).join(' / ')} cr. So the EBITDA margin fell from ${MOD.ebitdaMargin[ix('FY21')].toFixed(1)}% to ${MOD.ebitdaMargin[ix('FY26')].toFixed(1)}%: the acquired businesses (CPaaS messaging, live video) earn thin or negative margins, and the digital portfolio as a whole still lost money in FY26. Net profit swings with one-offs: FY25's ₹${n0(MOD.pat[ix('FY25')])} cr includes a ₹733 cr gain on selling properties to the STT data-centre associate; before exceptional items profit was ₹1,731 cr (FY23), ₹1,077 cr (FY24), ₹1,332 cr (FY25) and ₹1,055 cr (FY26) (Screener).` },
    { pair: [
      { type: 'column', title: 'Revenue by business: digital grew from ₹3,700 cr to ₹10,600 cr; core connectivity +4% a year', unit: '₹ crore (data pack)', x: FYS, series: [{ name: 'Core connectivity', values: FYS.map(f => sg(f).core), fmt: 'num' }, { name: 'Digital portfolio', values: FYS.map(f => sg(f).digital), fmt: 'num' }, { name: 'Voice', values: FYS.map(f => sg(f).voice), fmt: 'num' }, { name: 'Subsidiaries and real estate', values: FYS.map(f => sg(f).subsRE), fmt: 'num' }], stacked: true, labels: 'none', source: SRC.dp },
      { type: 'line', title: 'EBITDA margin: 25% (FY22) to ~19.5% after the acquisitions', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹4,200-4,800 cr for six years', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: one-offs make it swing', unit: 'Net profit attributable (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; FY20 loss incl. provisions; FY25 incl. the ₹733 cr property gain' },
    ] },
    { callout: '**Our view:** the business is a steady ₹4,500-5,000 cr EBITDA network with a loss-making growth portfolio bolted on. The investment case is whether digital turns profitable. We forecast EBITDA of {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E (margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}), with digital reaching break-even only in FY29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns halved as cash went into acquisitions; capex ~9-10% of sales, dividends ~40-50% of profit',
  blocks: [
    { p: `In FY22-FY23 Tata Comm generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends, and cut debt. In FY24-FY26: ₹${n0(cash.cfo2)} cr of operating cash, ₹${n0(cash.cx2)} cr of capex and ₹${n0(cash.dv2)} cr of dividends, plus The Switch (₹486 cr), Kaleyra (~US$100 mn plus its debt), Commotion (51% for ~₹227 cr) and ~₹300 cr a year into the STT data-centre associate. Net debt (company definition, excluding leases) went from ₹5,711 cr (Mar-23) to ₹9,126 cr (Mar-24) and ₹9,601 cr (Mar-26). ROCE (Screener) was ${RR('ROCE %').slice(-6).join('% / ')}% in FY21-FY26; the company's own ROCE fell from 28% (FY23) to 15% (FY26).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 24% (FY23) → 15% (FY26)', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before acquisitions, leases and interest**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: acquisitions', '–', 'Switch ₹486 cr; Kaleyra ~US$100 mn + debt; Commotion ~₹227 cr', ''],
      ['Memo: company free cash flow (CFO after cash capex)', '2,539 (FY23)', '747 / 306 / 1,474', ''],
    ], source: 'Screener.in cash flow (consolidated); company data pack; AR FY26; press releases on The Switch and Kaleyra.' } },
    { callout: '**The capital question:** the network earns well (we estimate core connectivity at a ~43% EBITDA margin), but the ₹10,600 cr digital portfolio, built partly by acquisition, lost money in FY26. The new CEO has said the next phase is to "harvest" these investments with stricter capital discipline; returns rise only if digital margins do.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & leverage', kicker: 'Balance sheet', title: 'Net debt ~2x EBITDA and almost no book equity: why ROE and P/B mean nothing here',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr (incl. ₹1,667 cr of lease liabilities; about 58% in foreign currency), cash ₹${n0(MOD.cash[ix('FY26')])} cr and investments ₹${n0(MOD.investments[ix('FY26')])} cr (liquid funds plus the STT associate at book). Company net debt was ₹9,601 cr, 1.99x EBITDA, and ₹10,400 cr (2.12x) at Jun-2026. Net worth is only ₹${n0(MOD.netWorth[ix('FY26')])} cr: losses in FY18-FY20 and earlier write-offs wiped out reserves, which were negative until FY22. So reported ROE (${MOD.roe[ix('FY26')].toFixed(0)}% in FY26, Screener ~33%) and P/B (~14x) are not useful measures; we use EV/EBITDA and ROCE. Contingent liabilities are large: DoT licence-fee (AGR) demands with interest of ₹11,025 cr and income-tax disputes of ₹1,736 cr (AR FY26 note 46), which the company considers not probable.` },
    { pair: [
      { type: 'column', title: 'Net debt (company, excl. leases): ₹5,700 cr → ₹9,600 cr', unit: 'Net debt (₹ crore)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Net debt', values: [5711, 9126, 9377, 9601, 10400], fmt: 'num' }], labels: 'all', source: SRC.dp },
      { type: 'line', title: 'Net worth: negative reserves until FY22', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. lease liabilities', ...bi.map(i => tk('borrowings', i))],
      ['of which lease liabilities', '1,043', '1,145', '1,477', '1,667'],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (liquid funds, STT associate, others)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets incl. intangibles and right-of-use', ...bi.map(i => tk('fixedAssets', i))],
    ], source: SRC.co + '. Screener schedules (lease liabilities); AR FY26 balance sheet and note 46.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata group 58.9%; the government has been out since 2021; Indian funds replaced foreign investors',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 19% → 14%; domestic institutions 12% → 20%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 1.7 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (Screener: incl. exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecast incl. lease additions)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const vr = require('./TATACOMM.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'TATACOMM.research.js')) ? require('./TATACOMM.research') : null;
  const report = {
    symbol: 'TATACOMM', listing: 'NSE: TATACOMM · BSE: 500483', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecom & Digital Infrastructure',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
