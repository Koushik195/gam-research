// Authoring source for the Radico Khaitan initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file):
// chapters built on reported financials (Screener consolidated, patched by RADICO.patch.js: stray FY07 column dropped; JV
// stakes out of treasury) plus the main writer. Part B (RADICO.research.js + part2-6, shared RADICO.ctx.js) adds the
// research chapters, cover, rating and statement notes.
// Usage: node tools/authoring/RADICO.js
const fs = require('fs');
const path = require('path');
const X = require('./RADICO.ctx');
const { C, F, A, AS0, n0, n1, pc, SA, SQ, sa, ix, FY26, FY25, RD, LINES, cagr, epsCagrHist, b } = X;
const SRC = { co: 'Radico Khaitan annual reports and earnings presentations; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const nr = FY26.netRevenue, cp = v => Math.round(v / nr * 1000) / 10;
const cost = [['Cost of goods', cp(3309.5)], ['Other operating costs', cp(FY26.otherOpex)], ['Freight & other selling', cp(FY26.sellingDistribution - FY26.adPromotion)], ['Advertising & promotion', cp(FY26.adPromotion)], ['Staff', cp(FY26.employee)], ['EBITDA', cp(FY26.ebitda)]];
const G = AS0.segMargins, imflM = [20.5, ...G.imfl], nonM = [9, ...G.nonImfl];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Three years of operating leverage: revenue +${n1(cagr(A.sales[ix('FY23')], A.sales[b], 3))}% a year since FY23, EBITDA margin from ${n1(A.ebitdaMargin[ix('FY23')])}% to ${n1(A.ebitdaMargin[b])}%, EPS from ₹${n1(A.eps[ix('FY23')])} to ₹${n1(A.eps[b])}`,
  blocks: [
    { p: `Radico's revenue (net of excise) nearly doubled from ₹${n0(A.sales[ix('FY23')])} cr in FY23 to ₹${n0(A.sales[b])} cr in FY26. Unlike United Spirits, the growth came from **volume and mix together**: own IMFL volume rose from 25.0 mn to 36.6 mn cases (P&A from 9.4 mn to 16.7 mn; regular boosted by Andhra Pradesh's reopening), while P&A revenue per case rose from ₹1,600 to ₹1,834. Profit grew much faster than revenue because three costs turned at once: grain and ENA prices eased after the FY23-25 spike (gross margin ${n1(sa('FY24').grossMargin)}% in FY24 to ${FY26.grossMargin}% in FY26 and 49.1% in Q1FY27), fixed costs were spread over 50% more cases (staff from 5.4% to 4.0% of revenue) and interest fell as the Sitapur loans were repaid. EPS went from ₹${n1(A.eps[ix('FY23')])} to ₹${n1(A.eps[b])}, ${n1(epsCagrHist)}% a year; FY26 alone was +75%. The FY23 trough matters for reading the multiple history: EPS fell 16% that year as the capex cycle and grain inflation hit together.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY23')])} cr (FY23) to ₹${n0(A.sales[b])} cr (FY26), ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Net revenue after excise (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 11% (FY23) to 17% (FY26); we model 20-22%', unit: 'EBITDA margin on net revenue (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 24, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 net revenue went (standalone)', unit: 'FY26, % of net revenue', x: cost.map(c => c[0]), series: [{ name: 'Share', values: cost.map(c => c[1]), fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'AR FY26 directors\' report and notes 32-38; Q4FY26 presentation' },
      { type: 'column', title: `EPS: ₹${n1(A.eps[ix('FY23')])} (FY23) to ₹${n1(A.eps[b])} (FY26); ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹, consolidated); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'FY25 → FY26 (₹ crore, consolidated)', head: ['', 'FY25', 'FY26', 'Change', 'Note'], wide: [4], rows: [
      ['Net revenue', n0(FY25.netRevenue), n0(FY26.netRevenue), pc((FY26.netRevenue / FY25.netRevenue - 1) * 100), 'P&A ₹3,064 cr (+31%), Regular ₹1,263 cr (+28%, Andhra), Non-IMFL ₹1,695 cr (+15%)'],
      ['Gross margin', `${FY25.grossMargin}%`, `${FY26.grossMargin}%`, '+250bp', 'Mix (P&A 70% of IMFL revenue) and softer grain'],
      ['EBITDA (company)', n0(FY25.ebitda), n0(FY26.ebitda), pc((FY26.ebitda / FY25.ebitda - 1) * 100), `Margin ${FY25.ebitdaMargin}% → ${FY26.ebitdaMargin}%; A&SP ₹${n0(FY25.adPromotion)} → ₹${n0(FY26.adPromotion)} cr`],
      ['Depreciation', n0(FY25.dep), n0(FY26.dep), pc((FY26.dep / FY25.dep - 1) * 100), 'Sitapur and Rampur assets in a full year; leases up'],
      ['Finance cost', n0(FY25.finance), n0(FY26.finance), pc((FY26.finance / FY25.finance - 1) * 100), 'Term loans cut from ₹290 cr to ₹130 cr'],
      ['Other income + JV share', '5', n1(FY26.otherIncomeConsol + FY26.jvShare), '', `Incl. Sitapur grant ₹${FY26.oiParts.sitapurGrant} cr and RNV JV ₹${FY26.jvShare} cr`],
      ['Exceptional items', '–', n1(FY26.exceptional), '', 'Rampur municipal tax (₹7.0 cr) and new labour code (₹9.6 cr)'],
      { hl: true, cells: ['**Net profit**', `**${n0(FY25.patConsol)}**`, `**${n0(FY26.patConsol)}**`, `**${pc((FY26.patConsol / FY25.patConsol - 1) * 100)}**`, `**EPS ₹25.8 → ₹${FY26.epsConsol}; tax 24.9%**`] },
    ], source: 'AR FY26 consolidated statements and directors\' report; Q4FY26 presentation' } },
    { callout: `**Our view:** FY26 was the year everything went right: volume (Andhra), mix (vodka, luxury), costs (grain) and debt. FY27 keeps two of the four: P&A and mix are accelerating, but the Andhra base turns against regular volumes and packaging costs are up. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E (+{{F.epsGrowth.0|pct}}, then ~20% a year): growth is real, but no longer +75%.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: gross margin up ~800bp in two years on mix and grain; IMFL now earns 23%+, Non-IMFL ~11%; the next leg is mix, not costs',
  blocks: [
    { p: `Radico's cost of goods (55% of FY26 net revenue) is grain and molasses spirit (raw materials ₹${n0(FY26.rawMaterials)} cr, 33%), bought-in ENA, malt and packaging (₹${n0(FY26.packingMaterials)} cr, 22%: glass, PET, cartons). Excise is collected for the states on top (₹14,926 cr in FY26, 71% of gross revenue). Gross margin troughed at ~41% in Q1FY25 when grain prices peaked and has risen in most quarters since, to 49.1% in Q1FY27: about 75bp from raw materials, 75bp from price increases and the rest from mix, despite ~₹30 cr of West Asia packaging inflation. A&SP stays inside a 6-8% band of IMFL revenue (6.9% in Q1). The business mix matters most: management says IMFL earns "23% plus" EBITDA margin and Non-IMFL (bulk spirit, animal feed) 11-11.5%, so every rupee shifted from Non-IMFL to P&A lifts the group margin.` },
    { pair: [
      { type: 'line', title: 'Gross margin by quarter: 41% (Q1FY25) to 49% (Q1FY27)', unit: '% of net revenue (standalone)', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMargin), fmt: 'pct' }], labels: 'all', min: 36, max: 52, source: 'Company earnings presentations (Q2FY25 derived)' },
      { type: 'line', title: 'EBITDA margin by quarter: 13.0% (Q1FY25) to 20.7% (Q1FY27)', unit: 'EBITDA margin (%), standalone', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.nsv * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 8, max: 24, source: 'Company earnings presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Our margin build: IMFL and Non-IMFL margins on each line\'s revenue', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['IMFL revenue (₹ cr)', n0(FY26.netRevenue - 1694.9), ...LINES.map(r => n0(r.imfl)), 'P&A + Regular + other IMFL'],
      ['  IMFL EBITDA margin', `~${imflM[0]}%`, ...G.imfl.map(m => `${m}%`), '"23% plus" in Q1FY27; 20-21% FY26 (CFO)'],
      ['Non-IMFL revenue (₹ cr)', n0(1694.9), ...LINES.map(r => n0(r.non)), 'Bulk spirit, ENA, animal feed, PET'],
      ['  Non-IMFL EBITDA margin', `~${nonM[0]}%`, ...G.nonImfl.map(m => `${m}%`), '11-11.5% in Q1FY27; ~9% FY26; 6-11% history'],
      { hl: true, cells: ['**Group EBITDA margin**', `**${n1(A.ebitdaMargin[b])}%**`, ...LINES.map(r => `**${n1(r.margin)}%**`), '**Guidance FY27: "around 20%"**'] },
    ], source: 'Q4FY26 and Q1FY27 calls; GAM estimates (assumptions.json segMargins)' } },
    { callout: `**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** FY27 sits on guidance (Q1 was 20.7% with the packaging hit; A&SP rises with launches and the tequila brand); FY28-29 gain ~1.7pp from P&A rising to ~${n1(LINES[2].paShareImfl)}% of IMFL revenue and operating leverage. Grain is the swing cost: the FY22-23 inflation cycle cut the margin from 17.2% (FY21) to 11.5% (FY23). Each 1pp of FY28E margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA, ~₹${n1(F.sales[1] / 100 * 0.75 / X.SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * 0.75 / X.SHARES / F.eps[1] * 100)}%).` },
  ],
};

module.exports = { financials, margins, RD, SRC };
if (require.main === module) {
  const P2 = require('./RADICO.partA2');
  const B = require('./RADICO.research');
  const p = { financials, margins, ...P2 };
  const report = {
    symbol: 'RADICO', listing: 'NSE: RADICO · BSE: 532497', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Consumer',
    cover: B.cover, sections: B.sections(p), statementNotes: { ...B.statementNotes },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
