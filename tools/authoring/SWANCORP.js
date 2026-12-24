// Authoring source for the Swan Corp initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated, Net Profit on the
// attributable basis after minorities via SWANCORP.patch.js; AR FY26 segment and standalone notes).
// Part B (SWANCORP.research.js, merging SWANCORP.part2-6.js) adds the research chapters.
// Usage: node tools/authoring/SWANCORP.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SWANCORP', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/SWANCORP.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SWANCORP: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SA = SG.annual, FYS = SA.map(a => a.fy);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const SRC = { co: 'Swan Corp AR FY25-26, Screener.in (consolidated; profit attributable to owners), GAM Research', seg: 'AR FY25 and FY26 segment notes (segment results include allocated other income)' };
const F26 = CO.fy26, OI = F26.otherIncomeSplit, B = F26.balance, SN = F26.segmentNetAssetsMar26;
const oneOff26 = OI.investmentGain + OI.loanPrepaymentDiscount;

const financials = {
  id: 'trajectory', nav: 'Consolidated financials', kicker: 'Financials', title: 'Three years of profits, none of them from operations',
  blocks: [
    { p: `Swan reported attributable profit of ₹301 cr (FY24), ₹755 cr (FY25) and ₹274 cr (FY26). Operating profit tells a different story: consolidated EBITDA was ₹868 cr in FY24 (the FSRU was on charter), then **−₹141 cr in FY25 and −₹204 cr in FY26**. The profits since came from other income: ₹1,808 cr of gain on the sale of the FSRU Vasant-1 in FY25, and in FY26 ₹${n0(OI.investmentGain)} cr of profit on sale or revaluation of investments plus a ₹${n0(OI.loanPrepaymentDiscount)} cr discount for prepaying SDHI's insolvency-plan creditors. Strip those out and FY26 profit before tax was about −₹${n0(oneOff26 - F26.pbt)} cr.` },
    { pair: [
      { type: 'stacked', title: 'Revenue is ~85% low-margin petroleum trading', unit: 'Segment revenue (₹ crore)', x: FYS, series: [{ name: 'Trading (D&D + warehousing)', values: SA.map(a => a.tradeRev), fmt: 'num' }, { name: 'Energy (FSRU charter)', values: SA.map(a => a.lngRev), fmt: 'num' }, { name: 'Shipyard', values: SA.map(a => a.shipRev), fmt: 'num' }, { name: 'Real estate', values: SA.map(a => a.reRev), fmt: 'num' }, { name: 'Textiles', values: SA.map(a => a.texRev), fmt: 'num', color: '#7a5c99' }], minLabel: 250, source: SRC.seg },
      { type: 'column', title: 'EBITDA turned negative once the FSRU was sold', unit: '₹ crore', x: FYS, series: [{ name: 'EBITDA', values: SA.map(a => a.consEbitda), fmt: 'num' }, { name: 'Other income (incl. one-offs)', values: SA.map(a => a.otherIncome), fmt: 'num' }, { name: 'Profit attributable', values: SA.map(a => a.patAttr), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'FY26 other income: ₹772 cr, of which ~₹636 cr will not recur', head: ['Item', '₹ crore', 'Recurring?'], rows: [
      ['Profit on sale / revaluation of investments', n0(OI.investmentGain), 'No'],
      ['Loan-prepayment discount (SDHI creditors)', n0(OI.loanPrepaymentDiscount), 'No'],
      ['Interest income (incl. on lease assets)', n0(OI.interest + OI.interestRou), 'Partly: falls as group cash is spent'],
      ['Exchange gain', n0(OI.fxGain), 'Volatile'],
      ['Scrap sales, miscellaneous, asset sales', n0(OI.scrap + OI.misc + OI.assetSaleGain), 'Small'],
      { hl: true, cells: ['**Total**', `**${n0(F26.otherIncome)}**`, ''] },
    ], source: 'AR FY26 consolidated note 30' } },
    { pair: [
      { type: 'column', title: 'EPS after minorities: one-offs in FY24-26, losses forecast', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: positive only while the FSRU was chartered', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -10, max: 25, source: SRC.co },
    ] },
    { callout: '**So what:** Swan\'s P&L is not a guide to its value. The trading arm earns 2-3% margins, the shipyard is still losing money while it restarts, the LNG terminal earns nothing, and the reported profits of FY25-26 were asset sales. What matters is what the pieces are worth, above all the 89% stake in Swan Defence, which the stock market values at more than Swan itself.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Where the money went: a QIP, an FSRU sale and a shipyard',
  blocks: [
    { p: `In February 2024 Swan raised ₹3,319 cr through a QIP (4.95 cr shares at ₹670, now ₹${n0(280.2)}). In October 2024 it sold the FSRU it had bought for Jafrabad for ~US$399 mn. That money has gone into three places: paying down debt (consolidated borrowings ₹4,985 cr at Mar-23 → ₹${n0(B.borrowingsNonCurrent + B.borrowingsCurrent)} cr at Mar-26), finishing the Jafrabad terminal (over ₹3,500 cr spent of ~₹4,500 cr committed, still without an FSRU), and reviving the Pipavav shipyard (Hazel Infra lent SDHI ₹1,711 cr interest-free by Mar-26 and SDHI prepaid its insolvency-plan creditors).` },
    { exhibit: { type: 'table', title: 'Group net assets by segment, March 2026 (₹ crore, incl. minorities\' share)', head: ['Segment', 'Net assets', 'What it is', 'FY26 segment result'], wide: [2], rows: [
      ['Energy (Jafrabad LNG + former FSRU company)', n0(SN.energy), 'Terminal 92.86% built; no FSRU; Triumph Offshore\'s cash and investments', n0(CO.profile.fy26SegmentEbit.energy)],
      ['Shipyard (SDHI)', n0(SN.shipyard), 'Pipavav yard at the group\'s acquisition value, funded partly by Hazel\'s ₹1,711 cr loan', n0(CO.profile.fy26SegmentEbit.shipyard)],
      ['Distribution & Development', n0(SN.distribution), 'Veritas and Ignivis trading', n0(CO.profile.fy26SegmentEbit.distribution)],
      ['Warehousing', n0(SN.warehousing), 'Veritas\' Hamriyah terminal and logistics', n0(CO.profile.fy26SegmentEbit.warehousing)],
      ['Real estate (Construction/Others)', n0(SN.realEstate), 'Leased parks, Mumbai commercial, Bengaluru projects', `${n0(CO.profile.fy26SegmentEbit.realEstate)} (incl. investment gains)`],
      ['Manufacturing', n0(SN.manufacturing), 'No revenue', '–'],
      ['Textiles', n0(SN.textile), 'Swan Mills division', n0(CO.profile.fy26SegmentEbit.textile)],
      ['Unallocable', n0(SN.unallocable), 'Mainly tax provisions', '–'],
      { hl: true, cells: ['**Total equity (owners ₹7,536 cr + minorities ₹1,658 cr)**', `**${n0(Object.values(SN).reduce((s, v) => s + v, 0))}**`, '', `**${n0(CO.profile.fy26SegmentEbit.total)}**`] },
    ], source: 'AR FY26 note 44 (segment assets less segment liabilities); results before interest and tax' } },
    { callout: '**Capital allocation verdict:** the group has turned a QIP and an asset sale into two large projects that do not yet earn their keep. ₹3,464 cr sits in an LNG terminal with no FSRU and no revenue; ₹2,527 cr in a shipyard that lost ₹214 cr in FY26. Shareholders have received ₹0.15 a share. The shipyard bet looks better than it did (real orders, a market value of ₹14,523 cr), but the cash returns are years away.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Debt & cash', kicker: 'Balance sheet', title: 'Debt is down, but the group now funds itself through its own subsidiaries',
  blocks: [
    { p: `Consolidated borrowings fell from ₹4,985 cr (Mar-23) to ₹${n0(B.borrowingsNonCurrent + B.borrowingsCurrent)} cr (Mar-26); cash and investments were ₹1,655 cr (Screener), so net debt was only ~₹475 cr. The largest external loan is now SDHI's ₹1,020 cr NaBFID term loan (NaBFID rate + 1.25%, 10.75 years). Swan standalone owes ₹${n0(F26.standalone.borrowings)} cr, has lent ₹${n0(F26.standalone.loansToSubsidiaries)} cr to subsidiaries and holds ₹${n0(F26.standalone.investmentsAtCost)} cr of subsidiary investments at cost (Swan LNG: ₹496 cr equity, ₹130 cr preference shares, ₹2,210 cr 0.001% debentures).` },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Borrowings', '3,449', '2,823', '2,130'], ['Cash and bank (Screener)', '1,320', '1,576', '822'], ['Investments', '134', '668', '833'],
      ['Net worth attributable to owners', '6,279', n0(B.equityOwnersFy25), n0(B.equityOwners)], ['Minority interest', '–', n0(B.nciFy25), n0(B.nci)],
      ['Capital work in progress (mainly Jafrabad)', '3,657', '3,870', '3,997'], ['Cash from operations', '26', '−529', '−14'],
    ], source: 'Screener.in (consolidated); AR FY26 balance sheet (net worth, minorities)' } },
    { callout: '**The quiet risk is the plumbing.** Money moves between Swan, Hazel Infra, Triumph Offshore, Swan LNG and SDHI as interest-free loans, debentures at 0.001% and preference shares; promoters have pledged ~40% of their shares for a NaBFID-backed group facility; Q1FY27 interest rose to ₹34.5 cr a quarter (₹20 cr in Q4FY26). None of this is alarming at today\'s debt levels, but each new project (FSRU charter, yard expansion) will add debt or need more inter-company funding.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 54% (40% of it pledged), institutions 23%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter holding fell to 53.96% with the Feb-2024 QIP', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 75, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Institutions came in with the QIP and stayed', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: '*Consolidated. Net profit and EPS are attributable to owners (after minorities). Other income includes one-off gains (FY25 FSRU sale; FY26 investment gains and a loan-prepayment discount). In FY27-29E minorities\' share of losses is not credited (see Forecasts).*' },
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true }, { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income (incl. one-offs)' }, { key: 'interest', name: 'Interest' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'dep', name: 'Depreciation' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit (after minorities)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const R = fs.existsSync(path.join(__dirname, 'SWANCORP.research.js')) ? require('./SWANCORP.research') : null;
  const report = {
    symbol: 'SWANCORP', listing: 'NSE: SWANCORP · BSE: 503310', date: '30 September 2026', rating: R?.rating || 'HOLD', analysts: 'GAM Research — Chemicals & Holding companies',
    cover: R?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: R ? R.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(R?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
