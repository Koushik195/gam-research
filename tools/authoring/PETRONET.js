// Authoring source for the Petronet LNG initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (PETRONET.research.js +
// part2-6, shared PETRONET.ctx.js) adds the research chapters. PETRONET.val.js first syncs the derived multiples.
// Usage: node tools/authoring/PETRONET.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PETRONET', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'PETRONET.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[89]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const cfo = sum('cfo', 'FY21', 'FY26'), capex = sum('capex', 'FY21', 'FY26'), divs = sum('dividendsPaid', 'FY21', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue follows LNG prices; EBITDA has crept from ₹4,700 cr to ₹5,300 cr in five years',
  blocks: [
    { p: 'Petronet\'s revenue is mostly the price of the Qatari LNG it buys and passes on to its customers, so it swings with world gas prices: ₹26,023 cr in FY21, ₹59,899 cr in FY23 after the Russia-Ukraine spike, ₹43,495 cr in FY26. What the company actually earns is the regasification tariff on every mmBtu it handles, plus small marketing and trading margins. That is why EBITDA is much steadier: ₹4,700 cr in FY21, ₹4,854 cr in the FY23 dip (Dahej at 78%), ₹5,525 cr in FY25 and ₹5,338 cr in FY26. Net profit rose from ₹2,939 cr to ₹3,913 cr (EPS ₹19.6 to ₹26.1), helped by interest on a growing cash pile (other income ₹377 cr to ₹861 cr).' },
    { pair: [
      { type: 'column', title: 'EBITDA: steady, ~₹5,200-5,500 cr since FY22', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹3,900-4,000 cr for two years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue is a pass-through of LNG prices', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income doubled as cash piled up', unit: 'Other income (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Other income', ref: 'A.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co + '. Excludes the JV share (₹103 cr in FY26), which is reported below tax.' },
    ] },
    { callout: '**Our view:** the EBITDA margin (8-18%) means little here; EBITDA per mmBtu does (₹57-65 in FY22-FY26). Earnings have grown about 6% a year since FY21, roughly the 5% annual tariff escalation, while volumes went nowhere (896 TBTU in FY21, 901 TBTU in FY26). The next leg of growth was meant to come from the 5 mmtpa Dahej expansion; it arrived in March 2026, the same month Qatar stopped shipping.' },
  ],
};

const seasons = {
  id: 'quarters', nav: 'Recent quarters', kicker: 'Quarterly run-rate', title: 'The last two quarters were flattered: a use-or-pay reversal in Q4, trading gains in Q1',
  blocks: [
    { p: 'Quarterly EBITDA ran at ₹1,100-1,250 cr through FY26 until Q4 (₹1,861 cr), which included a ₹496 cr net reversal of use-or-pay provisions after customers paid CY2022 dues, plus ₹213 cr of trading and inventory gains. Q1FY27 EBITDA was ₹1,535 cr on the lowest volume in years (207 TBTU) because spot LNG prices spiked: Petronet made ₹301 cr from trading and ₹193 cr from inventory revaluation. Without those items EBITDA per mmBtu was about ₹49-53 in every quarter from Q1FY26 to Q1FY27.' },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: two spikes from one-offs', unit: 'EBITDA (₹ crore)', x: 'Q.labels', series: [{ name: 'EBITDA', ref: 'Q.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Quarterly revenue halved as Qatari cargoes stopped', unit: 'Revenue (₹ crore)', x: 'Q.labels', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Read Q1FY27 carefully:** revenue fell 53% because Petronet sold almost none of its own Qatari gas (31 TBTU vs 118 a year earlier); its customers brought their own cargoes and paid only the toll. The 33% rise in profit came from trading and inventory gains that management calls part of the business model when spot prices are far above contract prices. They are real, but they reverse when spot prices fall.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹11,400 cr of cash and no borrowings, about to be spent on petrochemicals`,
  blocks: [
    { p: `At Mar-2026 Petronet had ₹11,422 cr of cash and bank deposits (₹1,859 cr cash, ₹8,255 cr other bank balances, ₹1,308 cr deposits beyond a year) and no borrowings, only ₹2,341 cr of lease liabilities for its chartered LNG ships. Over FY21-26 it generated ₹${n0(cfo)} cr of operating cash, spent ₹${n0(capex)} cr on capex and paid ₹${n0(divs)} cr of dividends. That surplus is now committed: the Dahej petchem complex (₹20,685 cr), Gopalpur (₹6,355 cr) and the third jetty take capex to ~₹9,000 cr a year in FY27-28, more than twice what the business earns in cash after dividends.` },
    { pair: [
      { type: 'column', title: 'Capex jumps from ₹2,519 cr (FY26) to ~₹9,000 cr a year', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '; FY27-28 guidance from the Q1FY27 call.' },
      { type: 'line', title: 'ROCE: 30% in FY21, 23% in FY26 (cash dilutes it)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Lease liabilities (no borrowings)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances (excl. deposits over a year)', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (JVs at equity; Mar-25 incl. ₹1,042 cr liquid funds)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '; AR FY26 consolidated balance sheet. Deposits over a year: ₹400 cr (Mar-25), ₹1,308 cr (Mar-26).' } },
    { callout: '**Receivables fell from ₹3,267 cr to ₹1,039 cr in FY26** because Qatari cargoes (and the matching gas sales) stopped in March, and customers paid ₹630 cr of old use-or-pay dues. ₹720 cr of use-or-pay dues remain (₹413 cr net of provisions), mostly from CY2023.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: four state oil and gas companies with 12.5% each; funds own the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds ~26-29%; domestic institutions up to ~14%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 50%, unchanged since listing', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue (mostly LNG pass-through)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true, flag: { type: 'pct', th: 12 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (forecasts incl. JV share)', flag: { type: 'pct', th: 30 } },
      { key: 'interest', name: 'Interest (mostly ship leases)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 12 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex', flag: { type: 'pct', th: 60 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', flag: { type: 'pct', th: 20 } },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, seasons, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  // The initiation text and multiples are frozen at 30-Sep-2026 (as in tools/authoring/TCS.js). Once the model rolls to a
  // results-update date, updates are written by PETRONET.update-<Q>.js and initiation.json is left as published.
  if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PETRONET: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
  require('./PETRONET.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'PETRONET.research.js')) ? require('./PETRONET.research') : null;
  const report = {
    symbol: 'PETRONET', listing: 'NSE: PETRONET · BSE: 532522', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, gas & consumable fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, seasons, balance, ownershipBase, statements }) : [financials, seasons, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
