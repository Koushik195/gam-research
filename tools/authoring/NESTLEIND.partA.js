// Nestlé India report, Part A1 (shared Part A inputs + financial trajectory; the writer is NESTLEIND.js). Part A:
// chapters built on reported financials (Screener consolidated: the company plus its 49% associate; FY = April-March since
// the 15-month FY24, calendar years before). Part B (NESTLEIND.research.js + part2-6, shared NESTLEIND.ctx/ctx2.js) adds
// the research chapters, cover, rating and statement notes. Usage: node tools/authoring/NESTLEIND.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NESTLEIND', 'research');
const SRC = { co: 'Nestlé India annual reports; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'NESTLEIND.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, TR = C.treasury, DV = C.dividends.rows, NOP = C.nonOperating, CX = C.capex.rows, F = M.forecast.F;
const n = v => Math.round(v).toLocaleString('en-IN');
const r1 = v => Math.round(v * 10) / 10;
const XL = [...SA.map(a => a.fy), ...F.years];
const PNL = { fy25: { rev: 20201.6, mat: 8749.8, emp: 2027.5, oth: 4654.6, ebitda: 4769.6, ad: 965.9, roy: 989.1, dep: 539.9, fin: 136.0, oi: 63.0, assoc: -24.0, exc: 183.4, tax: 1108.5, pat: 3207.6 },
  fy26: { rev: 23154.6, mat: 10341.3, emp: 2165.8, oth: 5341.4, ebitda: 5306.1, ad: 1224.2, roy: 1127.0, dep: 699.2, fin: 158.3, oi: 40.4, assoc: -45.5, exc: 120.8, tax: 1065.1, pat: 3499.1 } }; // AR26 consolidated P&L and notes 26-31
const pc = (a, x) => `${(a / x * 100).toFixed(1)}%`;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue +11% a year since FY21, EPS before one-offs only +8.5%: two flat years, then a sharp acceleration',
  blocks: [
    { p: `Nestlé India changed its year-end from December to March in 2023, so its reported history has a 15-month "FY24". On comparable April-March years rebuilt from quarterly results, revenue grew from ₹${n(SA[0].revenue)} cr in FY21 to ₹${n(SA[5].revenue)} cr in FY26 (11.2% a year) and EPS before one-off items from ₹${SA[0].epsBefore.toFixed(2)} to ₹${SA[5].epsBefore.toFixed(2)} (8.5% a year). The path was uneven. Inflation in milk, coffee, cocoa and wheat cut the margin to 21.9% in FY23, then price increases restored it to 24.3% in FY24. FY25 was a lost year: revenue +3.3% with volumes down 0.5%, and EPS before one-offs fell 4%. FY26 turned: revenue +14.6% on 10.7% volume growth (against a 4.2% a year average over the previous five years), as a new chairman raised advertising by 27%, rural distribution doubled its village reach and the Sep-2025 GST cut lowered consumer prices. But EPS before one-offs grew only 6%, because depreciation on the new plants rose 29% and the margin fell to 22.7%. Q1FY27 is when profit caught up: revenue +25%, profit +49%.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n(SA[0].revenue)} cr (FY21) to ₹${n(SA[5].revenue)} cr (FY26); ₹${n(F.sales[2])} cr in FY29E`, unit: 'Revenue (₹ crore); FY21-24 April-March rebuilt from quarters; FY27-29E = GAM', x: XL, series: [{ name: 'Revenue', values: [...SA.map(a => Math.round(a.revenue)), ...F.sales.map(Math.round)], fmt: 'num', growth: true }], source: 'Screener.in quarterly results; AR26; GAM estimates' },
      { type: 'line', title: 'EBITDA margin: 24.5% to 21.9% to 24.3%, now 22.7%; we model 23.6-24.0%', unit: 'EBITDA margin (Screener basis, after associate loss, %)', x: XL, series: [{ name: 'EBITDA margin', values: [...SA.map(a => a.ebitdaMarginPct), ...F.ebitdaMargin.map(r1)], fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue (consolidated)', x: ['Materials and traded goods', 'Employees', 'Advertising', 'Royalty to Nestlé (incl. tax)', 'Freight, power, other', 'EBITDA'], series: [{ name: 'Share', values: [44.7, 9.4, 5.3, 4.9, 12.9, 22.9], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'AR26 consolidated P&L and note 31 (company EBITDA ₹5,306 cr)' },
      { type: 'column', title: 'EPS before one-offs: ₹11.2 (FY21) to ₹16.8 (FY26), flat in FY24-26; ₹26.2 in FY29E', unit: 'EPS before exceptional items (₹, 192.83 cr shares); FY27-29E = GAM', x: XL, series: [{ name: 'EPS', values: [...SA.map(a => a.epsBefore), ...F.eps.map(e => Math.round(e * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Screener.in quarterly margins; AR26 note 4; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'FY25 → FY26: the P&L (₹ crore, consolidated, company definitions)', head: ['', 'FY25', 'FY26', 'Change', 'Note'], wide: [4], rows: [
      ['Revenue from operations', n(PNL.fy25.rev), n(PNL.fy26.rev), '+14.6%', 'Volume +10.7% (company); export incentives fell'],
      ['Materials and traded goods', n(PNL.fy25.mat), n(PNL.fy26.mat), '+18.2%', `Gross margin ${pc(PNL.fy25.rev - PNL.fy25.mat, PNL.fy25.rev)} → ${pc(PNL.fy26.rev - PNL.fy26.mat, PNL.fy26.rev)}: coffee, cocoa, milk`],
      ['Employee cost', n(PNL.fy25.emp), n(PNL.fy26.emp), '+6.8%', 'Labour-code past-service cost moved to exceptional items'],
      ['Advertising and promotion', n(PNL.fy25.ad), n(PNL.fy26.ad), '+26.7%', `${pc(PNL.fy25.ad, PNL.fy25.rev)} → ${pc(PNL.fy26.ad, PNL.fy26.rev)} of revenue`],
      ['Royalty (general licence fee + withholding tax)', n(PNL.fy25.roy), n(PNL.fy26.roy), '+13.9%', '4.5% of net sales plus tax borne'],
      { hl: true, cells: ['**EBITDA (company)**', `**${n(PNL.fy25.ebitda)}**`, `**${n(PNL.fy26.ebitda)}**`, '**+11.2%**', `Margin ${pc(PNL.fy25.ebitda, PNL.fy25.rev)} → ${pc(PNL.fy26.ebitda, PNL.fy26.rev)}`] },
      ['Depreciation / finance cost', `${n(PNL.fy25.dep)} / ${n(PNL.fy25.fin)}`, `${n(PNL.fy26.dep)} / ${n(PNL.fy26.fin)}`, '+29.5% / +16%', 'New noodles, coffee, chocolate lines; pension and lease interest'],
      ['Other income / associate', `${n(PNL.fy25.oi)} / ${n(PNL.fy25.assoc)}`, `${n(PNL.fy26.oi)} / ${n(PNL.fy26.assoc)}`, '', 'FY25 had tax-free bond interest; associate = Dr. Reddy\'s JV'],
      ['Exceptional items (credit)', n(PNL.fy25.exc), n(PNL.fy26.exc), '', 'FY25 business sales; FY26 tax-provision write-back less restructuring'],
      { hl: true, cells: ['**Net profit (reported)**', `**${n(PNL.fy25.pat)}**`, `**${n(PNL.fy26.pat)}**`, '**+9.1%**', 'Before one-offs ₹3,058 → ₹3,248 cr (+6.2%)'] },
      ['EPS (₹): reported / before one-offs', '16.63 / 15.86', '18.15 / 16.84', '', '192.83 cr shares after the 2025 bonus'],
    ], source: 'AR26 consolidated statements and notes 4, 26-31; GAM (EPS before one-offs)' } },
    { callout: `**Our view:** FY26 proved that Nestlé can grow volumes at double digits when it spends; it did not yet prove that it can do so profitably, since EPS before one-offs grew only 6%. Q1FY27 (profit +49%) is the first quarter where operating leverage and coffee deflation showed up. We forecast EPS of ₹${F.eps[0].toFixed(1)} / ${F.eps[1].toFixed(1)} / ${F.eps[2].toFixed(1)} for FY27-29E (+16% a year from ₹16.84), in line with consensus (₹20.4 / 23.7 / 26.8).` },
  ],
};

module.exports = { financials, SRC, SG, C, M, SA, SQ, TR, DV, NOP, CX, F, n, r1, XL, PNL, pc, RD };
