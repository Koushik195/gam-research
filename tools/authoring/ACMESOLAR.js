// Authoring source for the ACME Solar Holdings initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; ACMESOLAR.patch.js puts profit on
// the owners' basis, FY26 EPS pro forma on the 70.69 cr shares after the Jun-2026 QIP, and realigns Tax % and payout).
// Part B (ACMESOLAR.research.js + part2-6, shared ACMESOLAR.ctx.js / ctx2.js) adds the research chapters.
// ACMESOLAR.val.js first writes the derived valuation inputs. Templates: NTPCGREEN, ADANIGREEN, MARUTI (depth).
// Usage: node tools/authoring/ACMESOLAR.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ACMESOLAR', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ACMESOLAR.json'), 'utf8'));
const MOD = MODEL.annual, F = MODEL.forecast.F, QIPNET = 2772, FT = F.treasury.map(t => Math.round(-t - QIPNET));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const at = (k, f) => MOD[k][ix(f)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const yrs = ['FY24', 'FY25', 'FY26'];
const CC = { FY25: 119.46, FY26: 527.08 };
const nd = f => at('borrowings', f) - at('cash', f) - at('investments', f) + (CC[f] || 0);
const use26 = Math.round((at('interest', 'FY26') + at('dep', 'FY26')) / at('ebitda', 'FY26') * 100);
const oiShare = Math.round(at('otherIncome', 'FY26') / at('pbt', 'FY26') * 100);
const cfo3 = sum('cfo', 'FY24', 'FY26'), cx3 = sum('capex', 'FY24', 'FY26'), cxF = F.capex.reduce((s, v) => s + v, 0), cfoF = F.cfo.reduce((s, v) => s + v, 0);
if (ix('FY23') !== 3 || ix('FY26') !== 6) throw new Error('ACMESOLAR.js: balance-sheet tokens assume FY20-FY26 labels');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue +44% in FY26 to ₹${n0(at('sales', 'FY26'))} cr as Jaisalmer ran a full year; interest and depreciation took ${use26}% of EBITDA and other income made most of the profit`,
  blocks: [
    { p: `ACME's revenue fell from ₹${n0(at('sales', 'FY20'))} cr in FY20 to ₹${n0(at('sales', 'FY23'))} cr in FY23 as it sold operating plants (1,379 MW over its history; 369 MW in FY24, booked as a ₹744 cr exceptional gain). The 1,200 MW Jaisalmer block (SECI, ₹2.44/kWh), commissioned in Dec-2024 and Jan-2025, turned it round: revenue ₹${n0(at('sales', 'FY25'))} cr in FY25 and ₹${n0(at('sales', 'FY26'))} cr in FY26, operating EBITDA (Screener, before other income) ₹${n0(at('ebitda', 'FY25'))} cr and ₹${n0(at('ebitda', 'FY26'))} cr at an 88% margin. Below EBITDA, finance cost (₹${n0(at('interest', 'FY26'))} cr, after capitalising interest on plants under construction) and depreciation (₹${n0(at('dep', 'FY26'))} cr) took ${use26}% of it, so other income (₹${n0(at('otherIncome', 'FY26'))} cr, incl. ₹130 cr of derivative gains) was ${oiShare}% of PBT. Profit to owners was ₹${n0(at('pat', 'FY26'))} cr (EPS ₹8.24 reported, ₹7.06 on today's 70.69 cr shares); ROE ${Math.round(at('roe', 'FY26') * 10) / 10}%.` },
    { pair: [
      { type: 'column', title: `Operating EBITDA: ₹${n0(at('ebitda', 'FY24'))} cr (FY24) to ₹${n0(at('ebitda', 'FY26'))} cr (FY26); our ₹${n0(F.ebitda[2])} cr in FY29E`, unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27-29E GAM estimates (incl. battery sales).' },
      { type: 'stacked', title: 'Where EBITDA goes: interest and depreciation take ~85-90%', unit: '₹ crore', x: yrs, series: [{ name: 'Finance cost', values: yrs.map(f => at('interest', f)), fmt: 'num' }, { name: 'Depreciation', values: yrs.map(f => at('dep', f)), fmt: 'num' }, { name: 'Profit before tax', values: yrs.map(f => at('pbt', f)), fmt: 'num' }], labels: 'none', source: 'Screener.in (PBT after other income and exceptional items; FY24 incl. the ₹744 cr asset-sale gain)' },
    ] },
    { pair: [
      { type: 'column', title: `Profit to owners: ₹${n0(at('pat', 'FY25'))} cr (FY25) to ₹${n0(at('pat', 'FY26'))} cr (FY26); our ₹${n0(F.pat[2])} cr in FY29E`, unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY24 incl. the ₹744 cr asset-sale gain; FY26 incl. ₹130 cr of derivative gains; FY27-29E none.' },
      { type: 'line', title: 'EBITDA margin (Screener basis): ~88% on solar, lower as batteries grow', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 70, max: 100, source: SRC.co + '. Battery revenue is booked gross; charging power is an operating cost (Q1FY27 margin 85.5%).' },
    ] },
    { callout: '**Our view:** the operating plants are good (Rajasthan sun, central buyers, 88% margins). Until FY26, though, ACME earned little for shareholders: interest and depreciation absorbed almost all of EBITDA and profit leaned on other income and one-offs. FY27 is the first year the business earns its keep without them, mainly because batteries bought for ~₹93 lakh per MWh are earning ₹30-35 lakh a year at today\'s evening-peak spreads.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & funding', kicker: 'Capital allocation', title: `₹${n0(cx3)} cr of capex in three years against ₹${n0(cfo3)} cr of operating cash; FY27 alone needs ₹15,000-20,000 cr`,
  blocks: [
    { p: `Over FY24-FY26 ACME generated ₹${n0(cfo3)} cr of operating cash and spent ₹${n0(cx3)} cr on capex (Screener cash flow), helped by the FY24 sale of 369 MW. The gap was filled by the IPO (₹2,395 cr fresh issue at ₹289 in Nov-2024, ₹2,293 cr net; ₹1,795 cr of it prepaid subsidiary debt) and by debt: borrowings rose from ₹${n0(at('borrowings', 'FY24'))} cr (Mar-24) to ₹${n0(at('borrowings', 'FY26'))} cr (Mar-26). In June 2026 a QIP raised ₹2,800 cr at ₹279.50 (₹2,772 cr net) to bring forward capex on projects under construction. Dividends are token: two interims of ₹0.20 a share (Apr-2025 and Jan-2026), ₹${n0(at('dividendsPaid', 'FY26'))} cr in FY26. Capex guidance for FY27 is ₹15,000-20,000 cr (₹2,958 cr in Q1); we take ₹${F.capex.map(n0).join(' / ')} cr for FY27-29E. ROCE ${RR('ROCE %').slice(3).join('% / ')}% in FY23-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex is now ~4x operating cash', unit: '₹ crore', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 7-9%, held down by capital still under construction', unit: 'Return on capital employed (%), Screener basis', x: RL.slice(2), series: [{ name: 'ROCE', values: RR('ROCE %').slice(2), fmt: 'pct0' }], labels: 'all', min: 0, max: 15, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went, FY24-FY26 (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', ...yrs.map(f => n0(at('cfo', f))), n0(cfo3)],
      ['Capex (fixed assets purchased)', ...yrs.map(f => n0(at('capex', f))), n0(cx3)],
      { hl: true, cells: ['**Gap before asset sales and equity**', ...yrs.map(f => `**${n0(at('cfo', f) - at('capex', f))}**`), `**${n0(cfo3 - cx3)}**`] },
      ['Equity raised (IPO, net)', '0', '2,293', '0', '2,293'],
      ['Dividends paid', ...yrs.map(f => n0(at('dividendsPaid', f))), n0(sum('dividendsPaid', 'FY24', 'FY26'))],
      ['Memo: borrowings at year-end', ...yrs.map(f => n0(at('borrowings', f))), ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY25 (IPO). FY24 investing cash flow includes the 369 MW sale proceeds. After Mar-26: QIP ₹2,772 cr net (4-Jun-2026).' } },
    { callout: `**The funding question:** at our pace ACME spends ₹${n0(cxF)} cr on capex in FY27-29E against ₹${n0(cfoF)} cr of operating cash, so net debt goes from ₹${n0(nd('FY26') - QIPNET)} cr (Mar-26, after the QIP cash) to ~₹${n0(Math.round(FT[2] / 1000) * 1000)} cr by FY29E. Projects are funded mostly with debt, but the equity share still has to come from somewhere, and at this pace it is more than the business generates. In May-2025 management said it did not intend to raise more equity; it raised ₹2,800 cr a year later. We assume no further issue; one is likely if the build continues.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(nd('FY26'))} cr at Mar-26 incl. leases and capital creditors (${(nd('FY26') / at('ebitda', 'FY26')).toFixed(1)}x FY26 EBITDA); the June QIP cut it by ₹2,772 cr`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr (incl. ~₹908 cr of leases): mostly secured project loans (REC, PFC, NaBFID and banks; 8.4% weighted on operating projects), plus NCDs. Against them: ₹${n0(at('cash', 'FY26'))} cr of cash and bank balances and ₹${n0(at('investments', 'FY26'))} cr of investments. Contractors were owed another ₹${n0(CC.FY26)} cr for capex (₹${n0(CC.FY25)} cr at Mar-25), which we count as debt. Net debt on that basis was ₹${n0(nd('FY26'))} cr (company basis, excl. leases, ₹12,830 cr; ₹12,600 cr at Jun-26 after the QIP). ₹4,358 cr of capital work in progress and ₹2,075 cr of deferred government grants sit on the balance sheet. Ratings: ICRA and CRISIL AA−/Stable. Debtor days ${RR('Debtor Days').slice(4).join(' / ')} in FY24-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: `Net debt incl. capital creditors: ₹${n0(nd('FY25'))} cr (FY25) to ~₹${n0(Math.round(FT[2] / 1000) * 1000)} cr (FY29E)`, unit: 'Net debt (₹ crore)', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [nd('FY25'), nd('FY26'), ...FT], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings incl. leases, less cash and investments) plus capital creditors (AR); GAM model for FY27-29E, after the ₹2,772 cr QIP, no further equity' },
      { type: 'line', title: `Debtor days: ${RR('Debtor Days')[3]} (FY23) → ${RR('Debtor Days')[6]} (FY26)`, unit: 'Days', x: RL.slice(2), series: [{ name: 'Debtor days', values: RR('Debtor Days').slice(2), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Capital creditors (AR)', 'n.d.', 'n.d.', n0(CC.FY25), n0(CC.FY26)],
      ['Cash and bank balances', '{{A.cash.3|num}}', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Investments', '{{A.investments.3|num}}', '{{A.investments.4|num}}', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.3|num}}', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}'],
      ['Capital work in progress', '{{A.cwip.3|num}}', '{{A.cwip.4|num}}', '{{A.cwip.5|num}}', '{{A.cwip.6|num}}'],
    ], source: SRC.co + '. Company: net debt to net worth 1.7x (Mar-25) → 2.5x (Mar-26) → 1.6x (Jun-26, after the QIP); net worth ₹8,067 cr at Jun-26.' } },
  ],
};

const SHN = MODEL.shareholding.rows['No. of Shareholders'];
const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoter 71.4% after the QIP; institutions went from 7% to 19%; no pledge',
  blocks: [
    { pair: [
      { type: 'line', title: 'The QIP moved stock from the promoter to Indian institutions', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: `Shareholders: ${n0(SHN[0])} (Dec-24) to ${n0(SHN[SHN.length - 1])} (Jun-26)`, unit: 'Number of shareholders', x: MODEL.shareholding.periods, series: [{ name: 'Shareholders', values: SHN, fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, before other income)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener; incl. exceptional items)' },
      { key: 'interest', name: 'Finance cost (expensed)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹; FY26 on 70.69 cr post-QIP shares)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./ACMESOLAR.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'ACMESOLAR.research.js')) ? require('./ACMESOLAR.research') : null;
  const report = {
    symbol: 'ACMESOLAR', listing: 'NSE: ACMESOLAR · BSE: 544283', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
