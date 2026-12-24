// Authoring source for the Balrampur Chini Mills initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this
// file + BALRAMCHIN.partA2.js): chapters built on reported financials (Screener consolidated, patched in BALRAMCHIN.patch.js:
// FY26 EPS pro forma on post-issue shares, Q1FY27 EPS as published, shifted tax and payout rows; FY = April-March). Part B
// (BALRAMCHIN.research.js + part2-6, shared BALRAMCHIN.ctx.js / ctx2.js) adds the research chapters, cover, rating and
// statement notes. Usage: node tools/authoring/BALRAMCHIN.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BALRAMCHIN', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/BALRAMCHIN.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BALRAMCHIN: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Balrampur Chini Mills annual reports and presentations; Screener.in; GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SA = SG.annual, KP = C.kpis.rows, F6 = C.fy26, ER = C.eps.rows;
const n = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const K6 = KP.filter(r => r.fy >= 'FY19');
const pbitKg = r => Math.round(r.sugarPbit / r.sugarSales * 100) / 100, pbitBl = r => Math.round(r.distPbit / r.distSales * 100) / 100;
const fy26 = SA.find(a => a.fy === 'FY26'), fy25 = SA.find(a => a.fy === 'FY25');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Six flat years: revenue up a third since FY20, EBITDA stuck at ~₹700 cr and EPS down from ₹23.6 to ₹18.7; FY27-28 look different because sugar prices jumped and PLA starts',
  blocks: [
    { p: `Balrampur's revenue rose from ₹4,741 cr in FY20 to ₹${n(F6.revenue)} cr in FY26, about 5% a year. The growth came from the distillery (₹566 cr to ₹${n(fy26.distRev)} cr, three times larger) and from sugar prices (₹30.3/kg to ₹40.7/kg), not from sugar volume, which fell from 120.5 to 100.6 lakh quintals as more cane went to ethanol. Profit did not follow. Operating profit (EBITDA, before other income) was ₹682 cr in FY20, ₹714 cr, ₹707 cr, ₹522 cr in FY23, ₹786 cr, ₹711 cr and ₹747 cr in FY26: the same ₹700 cr with a bad year in the middle. Every gain was taken by something else: the state cane price (₹370 to ₹400 a quintal for the 2025-26 season), molasses transfer prices that rose while the oil companies kept ethanol prices frozen for three years, and higher depreciation after the distillery expansion (₹101 cr to ₹${n(F6.dep)} cr). Net profit went ₹519 cr, ₹480 cr, ₹465 cr, ₹284 cr, ₹534 cr, ₹437 cr, ₹${n(F6.pat)} cr; EPS ₹${ER.map(e => n2(e.reported)).join(', ')}. FY24 and FY25 include ₹101 cr and ₹42 cr of after-tax gains on the Auxilo Finserve stake; before them EPS was ₹${n2(ER.find(e => e.fy === 'FY24').before)} and ₹${n2(ER.find(e => e.fy === 'FY25').before)}.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,741 cr (FY20) to ₹6,271 cr (FY26); ₹{{F.sales.2|num}} cr in FY29E as PLA adds ~₹1,500 cr', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 14-15% to FY22, 11-14% since; we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA ÷ revenue (%), Screener consolidated basis', x: 'fin.labels', from: 'FY20', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went: 74 paise to cane and other materials', unit: 'FY26, % of revenue (Screener consolidated cost lines)', x: ['Materials (mostly cane)', 'Employees', 'Other costs (power, stores, freight)', 'EBITDA'], series: [{ name: 'Share', values: [74, 7, Math.round(100 - 74 - 7 - pct(747, F6.revenue)), pct(747, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'Screener.in cost schedules; AR FY26' },
      { type: 'column', title: 'EPS: ₹23.6 (FY20) to ₹18.7 (FY26); FY24-25 lifted by Auxilo gains', unit: 'EPS (₹); before = excluding exceptional items (Screener)', x: ER.map(e => e.fy), series: [{ name: 'Reported', values: ER.map(e => e.reported), fmt: 'n1' }, { name: 'Before exceptional items', values: ER.map(e => e.before), fmt: 'n1' }], labels: 'all', source: 'Screener.in; Q4FY26 presentation (deemed-disposal gain)' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', `FY26: sugar ₹${n(fy26.sugarRev)} cr (+12%; 100.6 lakh qtl at ₹40.73/kg), distillery ₹${n(fy26.distRev)} cr (+20%; 26.6 cr litres)`],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', `Company standalone basis ₹786 / ${n(C.fy25.ebitdaStandalone)} / ${n(F6.ebitdaStandalone)} cr; FY26 hit by the ₹30 SAP hike`],
      ['Other income (incl. associate, exceptional)', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', `Auxilo share ₹${n(F6.associateShare)} cr in FY26; Auxilo gains ₹140 cr (FY24) and ₹57 cr (FY25)`],
      ['Depreciation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', 'Maizapur distillery capitalised in FY24; PLA still in work in progress'],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', `FY26: working-capital loans ₹${n(C.financeCostNote.fy26.shortTerm)} cr; ₹${n(F6.capitalisedInterest)} cr more capitalised into PLA`],
      ['Profit before tax', '{{A.pbt.9|num}}', '{{A.pbt.10|num}}', '{{A.pbt.11|num}}', `Tax ${n1(C.fy25.taxRateStandalone)}% (FY25, MAT credit booked) and ${n1(F6.taxRateStandalone)}% (FY26) standalone`],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'No minorities; includes the Auxilo associate'] },
      ['EPS (₹, reported)', '26.49', '21.64', '18.74', `FY26 pro forma on the 21.13 cr post-issue shares: ₹17.89; dividend ₹3.50 a share`],
    ], source: 'Screener.in (consolidated; BALRAMCHIN.patch.js); AR FY26 Board\'s report and notes 28, 33, 36, 38' } },
    { callout: '**Our view:** this is a commodity processor whose profit is set in Lucknow and Delhi (cane price, sugar release and export rules, ethanol prices) as much as in its mills. FY27 breaks the pattern because domestic sugar prices jumped ~15% in July-August 2026 and PLA starts in December. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E: a peak in FY28E as sugar margins normalise and PLA ramps, not a new straight line.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Unit economics', kicker: 'Profitability', title: 'Think per kilo and per litre: sugar earns ₹5-6 a kilo before depreciation, up from ₹4; the distillery\'s profit per litre fell from ₹29 to under ₹8 as ethanol prices froze',
  blocks: [
    { p: `Two numbers explain Balrampur's profit. **Sugar profit per kilo sold**: segment PBIT was ₹${K6.map(pbitKg).map(n2).join(', ')} a kilo over FY19-26 (EBITDA ₹${n2(fy25.sugarEbitdaPerKg)} in FY25 and ₹${n2(fy26.sugarEbitdaPerKg)} in FY26; ₹6.13 and ₹6.21 with the small Others segment included, as we model it). It is the gap between the realisation (₹29.6 to ₹40.7 a kilo) and the cost of cane per kilo of sugar (the state price divided by the recovery: ₹400 ÷ 11.23% ≈ ₹35.6 for the 2025-26 crop), plus by-product credits. It improved after FY23 because sugar prices rose faster than cane prices and because molasses, bagasse and power fetched more. **Distillery profit per litre**: PBIT fell from ₹${n1(pbitBl(K6[0]))} (FY19) to ₹${n1(pbitBl(K6.at(-1)))} (FY26). Volumes more than doubled (11 to 27 cr litres), but the oil companies' prices for B-heavy and juice ethanol have not moved since ESY24 (₹60.73 and ₹65.61 a litre) while the sugar segment charges the distillery more for molasses (B-heavy ₹1,150 → ₹1,360 a quintal, C-heavy ₹600 → ₹800 in Oct-2025) and cane-juice costs rose with the cane price. The distillery made ${Math.round(fy26.distPbit / (fy26.distPbit + fy26.sugarPbit) * 100)}% of segment PBIT in FY26, down from 43% in FY24.` },
    { pair: [
      { type: 'column', title: 'Sugar PBIT per kilo: ₹2.6-3.2 to FY23, ₹4.4-5.1 since; we model EBITDA of ₹{{as.build.sugar.realisation.0|n1}} minus cane cost', unit: 'Sugar segment PBIT ÷ sugar sold (₹ a kilo); co-generation inside Sugar', x: K6.map(r => r.fy), series: [{ name: 'PBIT per kg', values: K6.map(pbitKg), fmt: 'n2' }], labels: 'all', source: 'Q4FY24 presentation; investor presentation Nov-2025; Q4FY26 presentation' },
      { type: 'column', title: 'Distillery PBIT per litre: ₹29 (FY19) to ₹7.7 (FY26)', unit: 'Distillery PBIT ÷ alcohol sold (₹ a bulk litre)', x: K6.map(r => r.fy), series: [{ name: 'PBIT per litre', values: K6.map(pbitBl), fmt: 'n1' }], labels: 'all', source: 'Q4FY24 presentation; investor presentation Nov-2025; Q4FY26 presentation' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 4-24%, set by the crushing calendar', unit: 'EBITDA ÷ revenue (%), consolidated; Q4 = peak crushing', x: 'Q.labels', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in quarterly results' },
      { type: 'column', title: 'Realisation vs volume: price did the work', unit: 'Sugar realisation (₹/kg) and sugar sold (lakh qtl)', x: K6.map(r => r.fy), series: [{ name: 'Realisation ₹/kg', values: K6.map(r => r.sugarReal), fmt: 'n1' }, { name: 'Sold (lakh qtl)', values: K6.map(r => r.sugarSales), fmt: 'n1' }], labels: 'none', source: 'Company presentations' },
    ] },
    { callout: '**What we model and why it matters.** Sugar EBITDA per kilo = realisation − cane price ÷ gross recovery − a conversion term calibrated to FY26: ₹{{as.build.sugar.realisation.0|n1}} / {{as.build.sugar.realisation.1|n1}} / {{as.build.sugar.realisation.2|n1}} a kilo against cane at ₹412.5 / 425 / 435 a quintal (averaging two seasons) gives ~₹8.5 / 7.4 / 5.3 a kilo, against ₹6.2 in FY26. Each ₹1 a kilo on ~120 lakh quintals is ~₹120 cr of EBITDA, ~₹4.2 of EPS; each ₹10 a quintal on cane is ~₹0.9 a kilo. Distillery EBITDA per litre ₹10.8 / 11.0 / 10.8 on 24.5 / 21.5 / 24.5 cr litres as B-heavy and juice routes close. Those two lines, not PLA, decide FY27-28.' },
  ],
};

module.exports = { financials, margins, RD, SG, C, n, n1, n2, pct };
if (require.main === module) require('./BALRAMCHIN.partA2').write();
