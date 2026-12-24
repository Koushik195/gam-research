// Authoring source for the Motilal Oswal Financial Services initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + MOTILALOFS.partA2.js): chapters built on reported financials (Screener, consolidated; MOTILALOFS.patch.js
// realigns tax and payout and uses profit for EPS). Part B (MOTILALOFS.research.js + part2-6, shared MOTILALOFS.ctx.js / ctx1 /
// ctx2) adds the research chapters. Usage: node tools/authoring/MOTILALOFS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MOTILALOFS', 'research');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MOTILALOFS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Screener.in (consolidated: revenue includes margin-funding and home-loan interest and treasury fair-value gains); GAM Research', deck: 'Company investor presentations FY24-Q1FY27 (operating PAT excludes treasury); GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Operating profit 3.5x in five years (₹671 cr FY21 to ₹2,360 cr FY26); reported profit fell in FY26 on treasury losses',
  blocks: [
    { p: 'Motilal Oswal reports two profits, and this report uses both. **Operating PAT** (the company\'s measure, in its investor deck) is the profit of the four businesses: asset and private wealth management, wealth management (retail broking, distribution, margin funding), capital markets (institutional equities, investment banking) and housing finance. It was ₹2,360 cr in FY26 (+16%). **Reported profit** (the accounts, Screener) adds the gains or losses on the group\'s own ₹8,797 cr treasury book (₹10,482 cr at Jun-2026), which is marked to market: ₹1,869 cr in FY26 after a treasury loss of ₹317 cr (incl. OCI), against ₹2,502 cr in FY25. Screener\'s revenue also includes interest on the margin-funding and home-loan books and the treasury\'s fair-value gains, and books MTM losses in expenses (Q4FY26 expenses ₹2,471 cr), so its margins swing with the market.' },
    { pair: [
      { type: 'column', title: 'Operating PAT: 3.5x since FY21, and still rising', unit: 'Operating PAT, company basis (₹ crore); FY27-29E GAM', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Operating PAT', values: 'OPPAT', fmt: 'num' }], labels: 'all', source: SRC.deck },
      { type: 'column', title: 'Reported profit swings with the treasury book', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue (Screener basis): 2.6x since FY21', unit: 'Revenue incl. lending interest and treasury gains (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'EPS: ₹41.74 in FY25, ₹31.06 in FY26', unit: 'EPS (₹, bonus-adjusted)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the operating businesses compounded at ~29% a year since FY21 (₹671 cr to ₹2,360 cr), led by asset and private wealth management; reported EPS is a poor guide because treasury marks added ₹1,093 cr in FY24 and took off ₹317 cr in FY26. We forecast operating PAT +10% / +17% / +16% (FY27-29E) and an 8% after-tax return on the treasury book after Q1FY27\'s actual gain, giving reported EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}}. The valuation uses operating PAT, as the street does.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'A twin engine: operating profit is reinvested in a treasury book that compounded at ~17-18% a year; no equity raised since the 2007 IPO',
  blocks: [
    { p: 'Management runs MOFSL as two engines. **Engine 1** is the operating businesses; **engine 2** is the treasury book, mostly the group\'s own money in its mutual funds, AIFs and private-equity and real-estate funds (the group\'s sponsor investment in its own products is ₹7,700+ cr; the promoters personally hold another ₹3,300+ cr in them, Q1FY27 deck p.45).After a dividend of ~20% of operating PAT, operating profit goes into the book, which management says compounded at a 17-18% XIRR since FY14 (Q1FY27 deck p.44) and backs group borrowing. The company has raised no external equity since its 2007 IPO, bought back shares three times, and issued 3 bonus shares for each share in 2024. Screener\'s cash from operations is negative in most years (₹{{A.cfo.11|num}} cr in FY26) because margin-funding and home loans count as operating assets.' },
    { pair: [
      { type: 'column', title: 'Treasury book: 2.8x since Mar-2021', unit: 'Treasury investments at market, March (₹ crore); Jun-26 latest', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Treasury book', values: [3125, 4094, 4326, 6113, 7730, 8797, 10482], fmt: 'num' }], labels: 'all', source: 'Company decks (FY24 p.32: cost + gain; FY25 p.13; FY26 p.14; Q1FY27 p.45)' },
      { type: 'column', title: 'ROE (reported): 35% in FY24, 16% in FY26', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Two ROEs.** Screener\'s FY26 ROE is ~16% on reported profit. The company quotes an operating ROE of 24% for FY26 (operating PAT on the net worth it allocates to the businesses) and a treasury return of −14% (Q4FY26 deck p.19). By business: asset and private wealth 37%, wealth management 16%, capital markets 56%, housing finance 10%. Our forecasts keep the dividend at ~20% of operating PAT, so book value compounds at {{F.roe.0|pct}}-{{F.roe.2|pct}} ROE in FY27-29E, helped by our assumed treasury return.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./MOTILALOFS.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'MOTILALOFS.research.js')) ? require('./MOTILALOFS.research') : null;
  if (B) P.financials.blocks[1].pair[0].series[0].values = B.OPPAT; else P.financials.blocks[1].pair[0].series[0].values = [671, 1091, 1114, 1535, 2029, 2360, 0, 0, 0];
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'MOTILALOFS', listing: 'NSE: MOTILALOFS · BSE: 532892', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
