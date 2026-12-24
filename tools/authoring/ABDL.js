// Authoring source for the Allied Blenders and Distillers initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated, patched by ABDL.patch.js: stray standalone
// columns dropped; net profit = profit attributable to owners; FY25-26 payout corrected) plus the main writer. Part B
// (ABDL.research.js + part2-6, shared ABDL.ctx.js) adds the research chapters, cover, rating and statement notes.
// Usage: node tools/authoring/ABDL.js
const fs = require('fs');
const path = require('path');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ABDL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'ABDL', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ABDL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./ABDL.ctx');
const { C, F, A, AS0, n0, n1, pc, SQ, ix, FY26, FY25, Q1, RD, LINES, b, marginCo } = X;
const SRC = { co: 'Allied Blenders annual reports and earnings presentations; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const nr = FY26.netRevenue, cp = v => Math.round(v / nr * 1000) / 10, O = FY26.opex;
const selling = O.sellingDistribution + O.salesPromotion + O.commission, levies = O.exciseLevies + O.ratesTaxes, bottling = O.bottlingCharges + O.contractLabour;
const cost = [['Grain spirit, malt, Scotch (raw materials)', cp(FY26.rawMaterials)], ['Packaging', cp(FY26.packingMaterials)], ['Selling, promotion, commission', cp(selling)], ['Other costs', cp(FY26.otherExpenses - selling - levies - bottling + FY26.stockInTrade + FY26.inventoryChange)], ['State levies, rates & taxes', cp(levies)], ['Staff', cp(FY26.employee)], ['Bottling fees & contract labour', cp(bottling)], ['EBITDA (before other income)', cp(FY26.ebitdaScreener)]];
const BR = [ // margin bridge, percentage points (Screener basis)
  ['India-UK FTA: cheaper bulk Scotch', 0.75, 0.6, 0, 'Guided 70-80bp in FY27 (from H2) and 130-140bp in FY28'],
  ['West Asia packaging shock', -1.05, 1.05, 0, '₹24 cr in Q1FY27, similar in Q2; assumed to reverse in FY28'],
  ['Backward integration (PET, UP bottling, malt, Aurangabad ENA)', 0.3, 0.9, 0.6, 'PET full year; ₹27 a case in UP from H2FY27; Aurangabad from H1FY28'],
  ['Mix (P&A share) and underlying gross margin', 1.0, 0.75, 0.5, 'P&A 47% of volume to ~55%; Q1FY27 underlying gross margin +522bp'],
  ['Luxury (ABD Maestro) losses', -0.2, 0.5, 0.4, '~₹41 cr loss in FY26; we assume ~₹60 cr, ₹35 cr, ₹10 cr'],
  ['ESOP cost, staff, advertising for relaunches and launches, inflation', -0.9, -1.5, -0.5, 'ESOP ₹5-6 cr a quarter; staff cost +27% in Q1FY27'],
];
const brSum = j => BR.reduce((t, r) => t + r[j], 0), sg = v => (v === 0 ? '–' : `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(2).replace(/0$/, '')}`);
[1, 2, 3].forEach(j => { const want = j === 1 ? F.ebitdaMargin[0] - A.ebitdaMargin[b] : F.ebitdaMargin[j - 1] - F.ebitdaMargin[j - 2]; if (Math.abs(brSum(j) - want) > 0.12) throw new Error(`ABDL margin bridge ${j}: ${brSum(j).toFixed(2)} vs ${want.toFixed(2)}`); });

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `A turnaround in two years: EBITDA margin ${n1(A.ebitdaMargin[ix('FY24')])}% (FY24) to ${n1(A.ebitdaMargin[b])}% (FY26), profit from ₹${n0(A.pat[ix('FY24')])} cr to ₹${n0(A.pat[b])} cr; revenue grew only ${n1(X.cagr(A.sales[ix('FY20')], A.sales[b], 6))}% a year since FY20`,
  blocks: [
    { p: `For most of its history ABD made almost no profit: net revenue of ₹${n0(A.sales[ix('FY22')])}-${n0(A.sales[ix('FY24')])} cr in FY22-FY24 left EBITDA margins of 6-7%, and interest of ₹${n0(A.interest[ix('FY23')])}-${n0(A.interest[ix('FY24')])} cr a year on ~₹800 cr of costly debt took nearly all of it (profit ~₹2 cr a year). Three things changed in FY25-FY26. **(1) The IPO** (July 2024, ₹1,000 cr of new money) replaced high-cost debt and unpaid statutory dues: interest fell from ₹${n0(A.interest[ix('FY24')])} cr to ₹${n0(A.interest[ix('FY25')])} cr. **(2) Gross margin** rose from 37.0% (FY24) to 42.1% and 45.6% as grain spirit (ENA) prices eased, state price increases came through and the mix improved. **(3) ICONiQ White**, launched in September 2022, went from 5.7 mn cases to 10.7 mn in FY26 and took Prestige & Above (P&A) from 37% to 47% of volume. Revenue growth itself is modest: +6% in FY25 and +11% in FY26, because Mass Premium volume is shrinking (−4% in FY26). FY26 profit of ₹${n0(A.pat[b])} cr is after a ₹${FY26.oneOff.total} cr charge for earlier-year tax; before it and a small labour-code item, EPS was ₹${n1(FY26.epsBeforeOneOffs)} against the reported ₹${FY26.eps}.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY22')])} cr (FY22) to ₹${n0(A.sales[b])} cr (FY26); ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Net revenue after excise (₹ crore); FY27-29E = GAM', x: 'fin.labels', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: `EBITDA margin: ${n1(A.ebitdaMargin[ix('FY23')])}% (FY23) to ${n1(A.ebitdaMargin[b])}% (FY26); we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}`, unit: 'EBITDA before other income, % of net revenue', x: 'fin.labels', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 net revenue went', unit: 'FY26, % of net revenue (after excise)', x: cost.map(c => c[0]), series: [{ name: 'Share', values: cost.map(c => c[1]), fmt: 'pct' }], labels: 'all', highlight: 'EBITDA (before other income)', source: 'AR FY26 consolidated notes 35-41' },
      { type: 'column', title: `EPS: ~₹0.1 (FY22-24) to ₹${n1(A.eps[b])} (FY26); ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹, attributable to owners); FY27-29E = GAM', x: 'fin.labels', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'FY25 → FY26 (₹ crore, consolidated)', head: ['', 'FY25', 'FY26', 'Change', 'Note'], wide: [4], rows: [
      ['Net revenue (after excise)', n0(FY25.netRevenue), n0(FY26.netRevenue), pc((FY26.netRevenue / FY25.netRevenue - 1) * 100), 'P&A ₹2,136 cr (+28%), Mass Premium & Others ₹1,589 cr (−5%), other operating revenue ₹198 cr'],
      ['Gross margin', `${FY25.grossMargin}%`, `${FY26.grossMargin}%`, '+350bp', 'Benign ENA and packaging, state price increases, mix; PET plant ~30bp'],
      ['Staff cost', n0(FY25.employee), n0(FY26.employee), pc((FY26.employee / FY25.employee - 1) * 100), 'New luxury team (~70 people), senior hires, first ESOP charge (₹4 cr)'],
      ['Other expenses', n0(FY25.otherExpenses), n0(FY26.otherExpenses), pc((FY26.otherExpenses / FY25.otherExpenses - 1) * 100), 'Sales promotion +20%, bottling fees +33%, state levies +21%'],
      ['EBITDA (company, incl. other income)', n0(FY25.ebitdaCompany), n0(FY26.ebitdaCompany), pc((FY26.ebitdaCompany / FY25.ebitdaCompany - 1) * 100), `Margin ${FY25.ebitdaMarginCompany}% → ${FY26.ebitdaMarginCompany}% (Screener basis ${FY26.ebitdaMarginScreener}%)`],
      ['Depreciation', n0(FY25.dep), n0(FY26.dep), pc((FY26.dep / FY25.dep - 1) * 100), 'PET plant; ~₹10 cr of accelerated depreciation in Q4'],
      ['Finance cost', n0(FY25.finance), n0(FY26.finance), pc((FY26.finance / FY25.finance - 1) * 100), `Includes ₹${FY26.oneOff.interest} cr of interest on earlier-year tax; ₹${FY26.financeParts.relatedPartyLoan} cr paid to the co-promoter`],
      ['Tax', '71', n0(FY26.tax), '', `Includes ₹${FY26.oneOff.tax} cr for earlier years; luxury losses carry no tax credit`],
      { hl: true, cells: ['**Profit attributable to owners**', '**195**', `**${n0(FY26.patOwners)}**`, `**${pc((FY26.patOwners / 194.86 - 1) * 100)}**`, `**EPS ₹6.97 → ₹${FY26.eps}; before one-offs ₹${n0(FY26.patOwnersBeforeOneOffs)} cr (+${n0((FY26.patOwnersBeforeOneOffs / 194.86 - 1) * 100)}%), EPS ₹${n1(FY26.epsBeforeOneOffs)}**`] },
    ], source: 'AR FY26 consolidated statements and notes; Q4FY26 presentation' } },
    { callout: `**Our view:** the easy part of the turnaround is done: the debt was refinanced once and grain prices fell once. From here profit growth has to come from selling more premium whisky and from the factories being built. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (guidance: mid-teens) and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E: flat on FY26's underlying ₹${n1(FY26.epsBeforeOneOffs)} this year, then +38% and +24% as margins step up.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: `Margins: gross margin up 860bp in two years on cheap grain spirit and mix; management promises ~18% EBITDA margin by FY28, we model ${n1(marginCo[1])}% on its basis`,
  blocks: [
    { p: `ABD's cost of goods (${n1(cp(FY26.rawMaterials + FY26.packingMaterials))}% of FY26 net revenue) is grain spirit, malt and bulk Scotch (₹${n0(FY26.rawMaterials)} cr) and packaging (₹${n0(FY26.packingMaterials)} cr: glass, PET, cartons). Excise of ₹${n0(FY26.exciseDuty)} cr is collected for the states on top (48% of gross revenue). Gross margin was 37% in FY24, 42.1% in FY25 and 45.6% in FY26, and 48.2% in Q4FY26. Management attributes only ~30bp of the FY26 gain to its own PET plant; "the balance is purely on account of price increases, control on our trade spend and state brand mix", with ENA prices stable to lower through the period. In Q1FY27 gross margin was 46.0%, and 48.4% before a ₹${Q1.supplyChainHit} cr hit from the West Asia conflict on PET resin and glass. Below gross profit, costs are rising faster than sales: staff +27% and other expenses +14% in Q1FY27 on a new luxury team, ESOPs and brand investment, so the EBITDA margin (company basis) slipped to ${Q1.ebitdaMarginCompany}% from ${Q1.ebitdaMarginCompanyLy}%.` },
    { pair: [
      { type: 'line', title: 'Gross margin by quarter: 39% (Q1FY25) to 48% (Q4FY26), 46% in Q1FY27', unit: '% of net revenue; company figure or (net revenue − cost of goods) ÷ net revenue', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMargin), fmt: 'pct' }], labels: 'all', min: 34, max: 52, source: 'Company earnings presentations (some quarters derived)' },
      { type: 'line', title: 'EBITDA margin by quarter: 10% (Q1FY25) to 17.9% (Q4FY26), 12.2% in Q1FY27', unit: 'Company EBITDA ÷ income from operations (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.ifo * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 6, max: 20, source: 'Company earnings presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Our margin bridge (percentage points of net revenue; EBITDA before other income)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [4], rows: [
      [`Opening margin`, `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', 'FY26: 13.8% (14.4% on the company\'s basis, which adds other income)'],
      ...BR.map(r => [r[0], sg(r[1]), sg(r[2]), sg(r[3]), r[4]]),
      { hl: true, cells: ['**Closing margin (GAM)**', '**{{F.ebitdaMargin.0|pct}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.ebitdaMargin.2|pct}}**', `**On the company's basis ${marginCo.map(m => n1(m) + '%').join(' / ')}; guidance: ~14.4%, ~18%, ~19%**`] },
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; GAM estimates (assumptions.json)' } },
    { callout: `**Why we stop short of guidance.** The guided ~18% for FY28 needs every lever to work at once: the FTA saving kept rather than competed away, three plants on time, Telangana raising prices, luxury losses shrinking and no turn in ENA or glass. We count the mechanical items and half of the rest, which gives ${n1(marginCo[1])}% on the company's basis. The target was raised from 17% to 18% in May-2026 by a management team that then changed, while FY27 is guided flat and Q1 fell short. Each 1pp of FY28E margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA and ~₹${n1(F.sales[1] / 100 * (1 - AS0.taxRate[1] / 100) / X.SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * (1 - AS0.taxRate[1] / 100) / X.SHARES / F.eps[1] * 100)}%).` },
  ],
};

module.exports = { financials, margins, RD, SRC };
if (require.main === module) {
  const P2 = require('./ABDL.partA2');
  const B = require('./ABDL.research');
  const p = { financials, margins, ...P2 };
  const report = {
    symbol: 'ABDL', listing: 'NSE: ABDL · BSE: 544203', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Consumer',
    cover: B.cover, sections: B.sections(p), statementNotes: { ...B.statementNotes },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
