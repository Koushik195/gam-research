// Authoring source for the Lloyds Metals and Energy initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; LLOYDSME.patch.js puts Net Profit on
// the owners' basis and restores the as-reported Jun-2026 quarter). Part B (LLOYDSME.research.js + part2-6, shared
// LLOYDSME.ctx.js) adds the research chapters. LLOYDSME.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/LLOYDSME.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'LLOYDSME', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'LLOYDSME.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const cfo = sum('cfo', 'FY22', 'FY26'), capex = sum('capex', 'FY22', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From a ₹146 cr EBITDA sponge-iron maker (FY22) to ₹6,205 cr (FY26) and ₹2,782 cr in one quarter',
  blocks: [
    { p: 'Until FY21 Lloyds Metals was a small sponge-iron and power company at Ghugus with revenue of ₹250-370 cr and EBITDA of ₹11-21 cr. The Surjagarh iron-ore lease (Gadchiroli), dormant for years in a Maoist-affected district, started producing in FY22 (2.8 MT) and was scaled to 10 MT by FY24 and 22 MT in FY26 as environmental clearances (EC) were raised. Revenue went from ₹692 cr (FY22) to ₹6,522 cr (FY24); EBITDA from ₹146 cr to ₹1,729 cr. FY25 was flat (EC stuck at 10 MT). FY26 changed the company twice: the EC rose to 26 MT and the first pellet plant ran, so standalone EBITDA more than doubled to ₹4,516 cr; and LMEL consolidated Thriveni\'s mining-services business (TEIPL, from Jul-2025) and two DRC copper companies, which took consolidated revenue to ₹17,113 cr and EBITDA to ₹6,205 cr (Screener basis). Q1FY27 alone delivered ₹7,354 cr of revenue and ₹2,782 cr of EBITDA.' },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹11 cr in FY21, ₹6,205 cr in FY26', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 includes TEIPL from 1-Jul-2025 and copper from Q4.' },
      { type: 'column', title: 'Net profit to owners: a loss in FY23 (arbitration award), ₹3,681 cr in FY26', unit: 'Net profit to owners (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY23 after a ₹1,194 cr exceptional charge (arbitration award, settled in 0% OFCDs, AR FY23 note 21(a)).' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: ₹251 cr (FY21) to ₹17,113 cr (FY26)', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 4% in FY21, 36% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: 0, source: SRC.co },
    ] },
    { callout: '**Our view:** the earnings jump is real and mostly organic (ore volume and pellets), but FY26 also bought growth: TEIPL and copper added ~₹1,690 cr of FY26 EBITDA (consolidated less standalone; TEIPL for nine months) and copper added debt before it added profit. From here the profit drivers are ore and pellet volumes at prices LMEL does not control, the new wire-rod mill, TEIPL\'s third-party contracts and a DRC copper start-up; costs fall with the slurry pipelines. Earnings per share rose ~25x from FY22 to FY26; share count rose ~1.5x (warrants, a share swap).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `Capex ₹${n0(capex)} cr in FY22-26 against ₹${n0(cfo)} cr of operating cash: the build-out is debt-funded now`,
  blocks: [
    { p: `Over FY22-26 LMEL generated ₹${n0(cfo)} cr of operating cash (Screener basis; FY22-23 negative while the mine started) and spent ₹${n0(capex)} cr on fixed assets: the Surjagarh mine and its equipment, the 85 km Hedri-Konsari slurry pipeline (10 MTPA), two 4 MTPA pellet plants at Konsari, DRI and power expansion at Ghugus, and the 1.2 MTPA wire-rod mill (CWIP ₹13,946 cr at Mar-26). Until FY25 equity paid for it (promoter warrants at ₹740 raised ₹1,770 cr; net debt was ~nil at Mar-25). In FY26 borrowings rose from ₹1,073 cr to ₹20,716 cr, partly from capex and partly from consolidating TEIPL and the copper companies. Management guides ~₹11,000-11,500 cr a year of capex for two years and ₹15,000-20,000 cr in the third, plus ~US$300 m for copper in FY27; Panguna (PNG) and the larger Konsari steel plant come on top if approved.` },
    { pair: [
      { type: 'column', title: 'Capex: ₹56 cr (FY22) to ₹9,962 cr (FY26), ₹12,000-15,000 cr a year ahead', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY20', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Return on capital: 81% in FY23, falling as capital work piles up', unit: 'ROCE (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', source: 'Screener.in (ROCE on average capital employed incl. CWIP)' },
    ] },
    { callout: '**So what:** the ore-and-pellet investments earned extraordinary returns (ROCE 78-81% in FY23-24) because the ore body was cheap to open and the logistics fix was clever. The next ₹35,000-40,000 cr goes into lower-return or unproven assets: a first steel mill, beneficiation of low-grade BHQ, a third pellet plant, DRC copper and a mining-services arm. Returns will dilute; how far depends on execution and on prices LMEL does not control.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'Balance sheet: from net cash to ~₹17,350 cr of net debt in one year',
  blocks: [
    { p: 'At Mar-2026 LMEL (consolidated) had ₹20,716 cr of borrowings (Screener, including ₹2,822 cr of TEIPL compulsorily convertible preference shares shown as a liability and leases), ₹2,703 cr of cash and ₹666 cr of investments (mainly the 49.99% of Thriveni Pellets and power SPVs): net debt ~₹17,350 cr. The company splits it as standalone ₹3,901 cr, TEIPL ₹5,373 cr (incl. the preference shares) and the copper companies ~₹8,070 cr (residual; Chemaf carries ~US$800 m of inherited debt that management is restructuring). By Jun-2026 net debt was ~₹19,000 cr (CFO). Standalone LMEL also lent ₹1,959 cr to related parties in FY26 and guarantees debt of related parties (AR FY26).' },
    { pair: [
      { type: 'column', title: 'Borrowings: ₹33 cr (Mar-24), ₹20,716 cr (Mar-26)', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Working capital: inventory and payable days both jumped in FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. TEIPL CCPS, leases)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (associates, SPVs)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Other liabilities (payables, advances, NCI)', '{{A.otherLiab.8|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '; AR FY26; Q4FY26 deck (net debt by entity)' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 61.6%, Sunflag 10.7%, institutions only ~4%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions still own very little: FIIs 1.9%, DIIs 2.2%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 65.7% to 61.6% as warrants converted and shares were swapped', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E (consolidated; profit to owners)', rows: [
      { key: 'sales', name: 'Revenue (FY26 incl. TEIPL from Jul-2025)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'otherIncome', name: 'Other income (FY23 incl. exceptional charge)', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax (incl. associates)' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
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
  require('./LLOYDSME.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'LLOYDSME.research.js')) ? require('./LLOYDSME.research') : null;
  const report = {
    symbol: 'LLOYDSME', listing: 'NSE: LLOYDSME · BSE: 512455', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
