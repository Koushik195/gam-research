// Authoring source for the GAIL (India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported standalone financials (Screener standalone via GAIL.patch.js; AR FY22-26
// segment notes). Part B (GAIL.research.js, merging GAIL.part2-6.js on the shared GAIL.ctx.js) adds the research chapters.
// GAIL.val.js first syncs the derived multiple and the listed-stake values into assumptions.json.
// Usage: node src/model.js GAIL -> node tools/authoring/GAIL.js -> node src/model.js GAIL
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GAIL', 'research');
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SA = SG.annual, FYS = SA.map(a => a.fy), n0 = v => Math.round(v).toLocaleString('en-IN');
const SRC = { seg: 'GAIL AR FY22, FY24, FY26 standalone segment notes; GAM Research', scr: 'Screener.in (standalone), GAM estimates FY27-29E' };
const SEG = [['ngt', 'Gas transmission'], ['mkt', 'Gas marketing'], ['lhc', 'LPG & liquid HC'], ['pc', 'Petrochemicals'], ['lpgt', 'LPG transmission'], ['oth', 'Other']];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A pipeline annuity with three commodity businesses bolted on: profit swings come from marketing, petchem and LPG',
  blocks: [
    { p: `GAIL's standalone revenue (₹1.39 lakh cr in FY26) is ~90% gas it buys and resells, so revenue says little. Profit is the sum of six very different businesses. Gas transmission, a regulated pipeline business, earned EBITDA of ₹4,686 cr in FY21 and ₹7,604 cr in FY26 and fell only once (FY23, when the gas it burns to run the pipelines became expensive). The other five swing: marketing from −₹599 cr (FY21) to ₹6,756 cr (FY24); petrochemicals from ₹1,730 cr (FY22) to −₹1,008 cr (FY26); LPG and liquid hydrocarbons from ₹2,984 cr to ₹613 cr. Standalone EBITDA was ₹14,318 cr in FY25 and ₹10,324 cr in FY26; net profit ₹11,312 cr (incl. a ₹2,440 cr one-off settlement) and ₹6,968 cr. **The so-what: you are paying for a pipeline annuity of ~₹7,500-8,500 cr of EBITDA, plus whatever trading, petchem and LPG prices give that year.**` },
    { pair: [
      { type: 'stacked', title: 'Segment EBITDA: transmission is the steady half; the rest swings', unit: 'Segment EBITDA (₹ crore)', x: FYS, series: SEG.map(([k, nm]) => ({ name: nm, values: SA.map(a => Math.round(a[k + 'Ebitda'])), fmt: 'num' })), minLabel: 1500, source: SRC.seg + ' (FY25 marketing excludes the ₹2,440 cr LNG-supplier settlement)' },
      { type: 'column', title: 'EPS: ₹15.7 in FY27E on Q1 gains, then back to ~₹14', unit: 'Standalone EPS (₹)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.scr },
    ] },
    { exhibit: { type: 'table', title: 'Segment EBITDA and the bridge to reported EBITDA (₹ crore, standalone)', head: ['', ...FYS], rows: [
      ...SEG.map(([k, nm]) => [nm, ...SA.map(a => n0(a[k + 'Ebitda']))]),
      ['Sum of segments', ...SA.map(a => n0(a.segEbitda))],
      ['Corporate costs and segment other income (to reconcile)', ...SA.map(a => n0(a.unalloc))],
      { hl: true, cells: ['**Reported EBITDA (Screener)**', ...SA.map(a => `**${n0(a.ebitda)}**`)] },
      ['Gas transmission volume (mmscmd)', ...SA.map(a => a.ngtVol ?? '–')],
      ['Gas marketing volume (mmscmd)', ...SA.map(a => a.mktVol ?? '–')],
    ], source: 'AR segment notes (EBIT + segment D&A); Screener.in; volumes from investor presentations. FY25 marketing excludes the ₹2,440 cr LNG-supplier settlement.' } },
    { callout: '**So what:** transmission EBITDA grew 62% in five years on tariff revisions (Apr-2023, Jan-2026) and new pipelines, not volume: volumes were 111 mmscmd in FY22 and 122 in FY26. The other businesses decide whether a year is good or bad: in FY26 marketing fell ₹1,800 cr and petchem ₹1,500 cr, so EBITDA fell 28% while transmission rose.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capex goes into pipelines the state wants and petrochemicals that have not paid; dividends take ~45-55% of profit',
  blocks: [
    { p: `GAIL spent ₹9,594 cr of capital outlay in FY26 (pipelines ₹2,900 cr, operational capex ₹2,443 cr, petrochemicals ₹2,059 cr, equity in JVs ₹1,594 cr) and guides ~₹11,500 cr for FY27 (₹6,176 cr already in Q1, three-quarters of it "operational capex including ship chartering"). Three things dominate: the national gas grid (MNJPL 1,707 km, finished May-2026; JHBDPL, KKMBPL-II, Gurdaspur-Jammu; three LPG lines ~₹6,700 cr), petrochemicals (PDH-PP Usar ₹11,256 cr; the PTA plant at GAIL Mangalore Petrochemicals) and state-directed ventures (Talcher coal gasification ₹2,170 cr invested; two proposed urea plants ~₹21,000 cr). Dividend: ₹7.50 a share for FY25 and ₹5.50 for FY26 (₹3,616 cr, 52% of profit).` },
    { exhibit: { type: 'rows', title: 'Cash generation and use (₹ crore, standalone)', from: 'FY21', rowsRef: [
      { name: 'Cash from operations', ref: 'fin.cfo', hl: true }, { name: 'Capex (Screener: fixed assets purchased)', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf', hl: true },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (standalone; dividend per share derived from Screener payout); GAM estimates. AR DPS: FY25 ₹7.50, FY26 ₹5.50.' } },
    { callout: '**Capital allocation verdict:** the pipelines earn a regulated return and are what India needs; the shareholder risk is in what else the state asks GAIL to fund. Petrochemicals have destroyed value in two of the last four years, and PDH-PP plus the PTA plant add ~₹16,000 cr more of commodity-chemicals capital just as Chinese capacity floods the market. Free cash flow is thin (₹1,800-3,600 cr a year in FY27-29E on our numbers) because capex runs at ~₹9,000 cr.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt of ₹21,846 cr, almost exactly matched by investments worth ₹32,800 cr',
  blocks: [
    { p: `At March 2026 GAIL had borrowings of ₹21,846 cr (incl. ₹4,432 cr of leases: chartered LNG ships) and ₹886 cr of cash. Against that it held ₹20,304 cr of investments at book: listed stakes (ONGC at fair value ₹8,779 cr; Petronet LNG, IGL, MGL and China Gas at a cost of ₹260 cr) and ₹11,259 cr of unlisted subsidiaries and JVs at cost. At the 30-Sep-2026 closes the listed stakes alone were worth ~₹21,500 cr. Net worth ₹74,074 cr; debt/equity ~0.3x.` },
    { exhibit: { type: 'table', title: 'Standalone balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (book)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
    ], source: 'Screener.in (standalone); GAIL AR FY26' } },
    { callout: '**So what:** solvency is not an issue (AAA-rated PSU). Two things to watch: debt rose from ₹7,656 cr (Mar-22) to ₹21,846 cr (Mar-26) to fund capex, and loans to group companies earn interest (₹716 cr in FY26) but carry their risk. In the engine\'s forecast, "treasury" is cash plus investments at book less borrowings, so it is not spendable cash.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government 51.5%, state companies and LIC another ~15%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter (President of India) steady at ~51.9%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Domestic institutions ~19%, foreign ~15%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: '*Standalone. Screener shows exceptional items inside other income (FY25: ₹2,440 cr LNG-supplier settlement). Other income includes dividends from ONGC, Petronet, IGL, MGL and GAIL Gas and interest on loans to group companies.*' },
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true }, { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income (incl. dividends, exceptional)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD, CO };

if (require.main === module) {
  // As-of guard (as in TCS.js): after a results update the initiation text and its derived multiples stay frozen.
  if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GAIL: model is past the initiation as-of; initiation.json and the valuation multiples left unchanged (frozen).'); process.exit(0); }
  require('./GAIL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'GAIL.research.js')) ? require('./GAIL.research') : null;
  const report = {
    symbol: 'GAIL', listing: 'NSE: GAIL · BSE: 532155', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, gas & consumable fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
