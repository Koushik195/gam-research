// Authoring source for the CCL Products (India) (CCL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file +
// CCL.partA2.js): chapters built on reported financials (Screener consolidated; Net Profit is already attributable: every subsidiary
// is wholly owned, so no patch; FY = April-March). Part B (CCL.research.js + part2-6, shared CCL.ctx.js / ctx2.js) adds the research
// chapters, cover, rating and statement notes. Usage: node tools/authoring/CCL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CCL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CCL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CCL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'CCL Products annual reports and calls; Screener.in; GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SQ = SG.quarterly, SA = SG.annual, P6 = C.pl.fy26, P5 = C.pl.fy25;
const n = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const cogs = p => p.materials + p.inventoryChange;
const gm = p => pct(p.revenue - cogs(p), p.revenue);
const ebExFx = P6.ebitda - P6.fxGain;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 3.6x in five years to ₹4,457 cr and EPS up 2.1x to ₹29.1; most of the revenue jump since FY24 is green-coffee price, most of the profit jump is volume',
  blocks: [
    { p: `CCL grew revenue from ₹1,242 cr in FY21 to ₹${n(P6.revenue)} cr in FY26, 29% a year, and EPS from ₹13.70 to ₹29.07, 16% a year. Read those two numbers separately, because they are driven by different things. Revenue follows the price of green coffee: CCL prices its contracts at cost plus a margin per kilo, so when robusta roughly doubled between 2023 and early 2025 the rupee value of every kilo sold doubled too. Management put FY26's +43.5% at ~18-20% volume and ~20-25% coffee price. Profit follows volume and the margin per kilo: EBITDA (before other income) rose from ₹298 cr to ₹${n(P6.ebitda)} cr as capacity went from ~38,500 t (FY22) to 77,000 t (FY26) and freeze-dried coffee and small packs lifted the margin per kilo from ~₹125-130 to ~₹140. The path was not smooth. FY24 EPS fell 12% (₹21.35 → ₹18.73) as the new capacity brought depreciation (₹64 cr → ₹98 cr) and expensive coffee brought interest (₹34 cr → ₹78 cr) before the volume arrived. FY25-26 were the payback: EPS +24% and +25%. One line flatters FY26: a ₹${n(P6.fxGain)} cr foreign-exchange gain booked inside other expenses (₹${n(P5.fxGain)} cr in FY25), about ${Math.round(P6.fxGain / P6.ebitda * 100)}% of EBITDA; without it EBITDA was ~₹${n(ebExFx)} cr, which is what ICRA uses (₹${P6.icraOpbdita} cr).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,242 cr (FY21) to ₹4,457 cr (FY26); ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin fell from 24% to 16% as coffee prices inflated revenue; we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA before other income ÷ revenue (%)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 28, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went: 65 paise on green coffee', unit: 'FY26, % of revenue (consolidated); other expenses net of the ₹78 cr FX gain', x: ['Green coffee and materials (net of stock change)', 'Other expenses', 'Employees', 'EBITDA'], series: [{ name: 'Share', values: [pct(cogs(P6), P6.revenue), pct(P6.otherExp, P6.revenue), pct(P6.employee, P6.revenue), pct(P6.revenue - cogs(P6) - P6.otherExp - P6.employee, P6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'AR FY26 consolidated P&L and notes 2.20-2.24' },
      { type: 'column', title: 'EPS: ₹13.7 (FY21) to ₹29.1 (FY26), with a dip in FY24; we forecast ₹{{F.eps.2|n1}} by FY29E', unit: 'EPS (₹), reported; FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'FY26 +43.5%: ~18-20% volume, ~20-25% coffee price; B2C ₹440 cr (+47%)'],
      ['Gross margin (%)', '–', `${gm({ ...P5, materials: 1914.54, inventoryChange: -71.96 })}%`, `${gm(P6)}%`, 'Falls when coffee prices rise (cost-plus: same rupees per kilo on a bigger base)'],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', `Includes FX gains of ₹${n(P5.fxGain)} cr (FY25) and ₹${n(P6.fxGain)} cr (FY26) inside other expenses`],
      ['Other income', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', 'Interest on cash ₹3.3 cr and miscellaneous ₹5.1 cr in FY26'],
      ['Depreciation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', 'FY26 +54%: Vietnam expansion (16,000 t) and Indian lines capitalised'],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', 'FY25 flattered by ~₹25-30 cr of interest capitalised on the Vietnam build (CFO)'],
      ['Profit before tax', '{{A.pbt.9|num}}', '{{A.pbt.10|num}}', '{{A.pbt.11|num}}', `Tax ₹${n(P5.tax)} cr (12%) and ₹${n(P6.tax)} cr (16%): Vietnam is tax-exempt`],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'No minorities: every subsidiary is wholly owned'] },
      ['EPS (₹)', '18.73', '23.24', '29.07', `Dividend ₹${C.dividends.FY26} a share for FY26 (~20% payout)`],
    ], source: 'Screener.in consolidated; AR FY26 consolidated statements and notes 2.18-2.26; Q4FY26 call' } },
    { callout: '**Our view:** a well-run contract manufacturer that has just finished a big capacity cycle and is now in the harvest phase: volume up, capex down, debt down. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E, close to the street. EPS grows faster than EBITDA because interest falls as debt is repaid and Vietnam keeps the tax rate low.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: judge CCL in rupees per kilo, not percent; ~₹140 a kilo of EBITDA, flat guidance for FY27, and an FX gain worth ~₹15 a kilo inside it',
  blocks: [
    { p: `Because CCL passes green coffee through at cost, its EBITDA margin in percent moves inversely with coffee prices and says little about the business: it was 24% in FY21 on cheap coffee and ${Math.round(P6.ebitda / P6.revenue * 100)}% in FY26 on dear coffee, while the rupees earned per kilo went up. The measure management, ICRA and the brokers use is EBITDA per kilo: ~₹125-130 until early FY26, ₹135-140 in Q3FY26, ~₹130 in Q4FY26 (a weaker mix) and ~₹140 for FY26 and Q1FY27. The rise came from freeze-dried coffee (30-40% more EBITDA per kilo than spray-dried), small packs (~20% of the business in FY26 from ~15%) and selling more directly to end customers. Management says that step is now in the base and guides EBITDA per kilo flat for FY27; Keynote expects lower-margin contracts to return as coffee prices soften. Two cost lines to watch: freight (₹${n(P6.freight)} cr; ~30% of exports are on CIF terms, so CCL carries the freight risk on them) and packing (₹${n(P6.packing)} cr), both pushed up in Q1FY27 by the West Asia war. And one gain: the ₹${n(P6.fxGain)} cr FX gain in FY26 is ~₹15-17 a kilo on the ~47,000-53,000 t CCL appears to have sold (implied from EBITDA ÷ EBITDA per kilo; CCL does not disclose volumes). CCL calls itself naturally hedged (it imports green coffee and exports instant coffee in dollars), but a falling rupee has helped two years running (₹96.6 to the dollar in July 2026).` },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 15-20%; the percent moves with coffee prices, not with profit per kilo', unit: 'EBITDA before other income ÷ revenue (%), Screener quarterly', x: 'Q.labels', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', min: 10, max: 24, source: 'Screener.in quarterly results' },
      { type: 'column', title: 'Quarterly EBITDA in rupees: ₹159-197 cr a quarter in FY26, ₹194 cr in Q1FY27', unit: 'EBITDA before other income (₹ crore), Screener quarterly', x: 'Q.labels', series: [{ name: 'EBITDA', ref: 'Q.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in quarterly results' },
    ] },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** B2B EBITDA grows with volume (+15% / +13% / +11%) and EBITDA per kilo (flat in FY27E as guided, then +2% a year); B2B revenue grows with volume and realisation (−4% in FY27E as cheaper coffee flows through, then flat). So the margin percent edges up only because realisation falls. B2C runs at 5% / 5.5% / 6%. We keep the FX gain in the base, as the street does; the bear case takes most of it out (−1.5pp of B2B margin is ~₹75 cr of FY28E EBITDA, ~₹5 of EPS).' },
  ],
};

module.exports = { financials, margins, RD, SG, C, n, pct, gm, cogs };
if (require.main === module) require('./CCL.partA2').write();
