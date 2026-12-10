// Honeywell Automation India report, part 3: domestic business, exports, and the moat scorecard. HAIL reports one segment and
// discloses revenue by geography only; forecasts from assumptions.json businessLines (checked to sum to model revenue in ctx).
const X = require('./HONAUT.ctx');
const { C, D, F, BL, n0, n1, SA, SQ, QL } = X;
const H = SA.filter(a => a.exp != null), YR = [...H.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'];
const line = k => [...H.map(a => a[k]), ...['FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const gr = (k, y, p) => Math.round((BL[y][k] / BL[p][k] - 1) * 100);
const g3 = k => `+${gr(k, 'FY27E', 'FY26')}% / +${gr(k, 'FY28E', 'FY27E')}% / +${gr(k, 'FY29E', 'FY28E')}%`;
const F26 = C.fy26, CTC = F26.costToComplete, RP = C.relatedParty;
const cagr = (k, a, z) => Math.round((Math.pow(SA.find(r => r.fy === z)[k] / SA.find(r => r.fy === a)[k], 1 / (+z.slice(2) - +a.slice(2))) - 1) * 100);

const domestic = {
  id: 'domestic', nav: 'Domestic business', kicker: 'Business line 1', title: 'Domestic: orders up 14%, revenue up 15% in FY26, but the margin went the other way',
  blocks: [
    { p: `Domestic revenue (process, building and sensing projects, products and services sold in India) grew from ₹${n0(H[0].dom)} cr in FY22 to ₹${n0(F26.domestic)} cr in FY26 (${cagr('dom', 'FY22', 'FY26')}% a year), with FY26 the best year (+15.4%). The external order book rose 14.1% to ₹${n0(F26.orderBook)} cr and unexecuted performance obligations on longer contracts 32% to ₹${n0(F26.rpo)} cr (AR FY26). JM Financial (Nov-2025) noted that third-party order inflows grew 11-31% a year in FY22-25 while third-party sales grew only 7% a year: orders were not turning into revenue on time.` },
    { p: `The margin damage sits here. Fixed-price contracts are ₹${n0(F26.fixedPrice)} cr (73% of revenue). When a contract's expected cost exceeds its revenue, HAIL books the whole expected loss at once: additions to that provision were ₹${n1(CTC.additionsFY25)} cr in FY25 and ₹${n1(CTC.additions)} cr in FY26, against an opening balance of ₹${n1(CTC.openingFY25)} cr in FY25 (AR note 35). Cost of goods sold rose from 53.2% of sales (FY23) to 61.5% (FY26); JM puts quarterly gross margin at 35-40% in FY25-26 against "historic levels of 40-50%".` },
    { pair: [
      { type: 'column', title: `Domestic revenue: ${g3('dom')} on our numbers`, unit: 'India revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'India', values: line('dom'), fmt: 'num' }], labels: 'all', source: 'AR FY26 (note 28, performance highlights); GAM estimates' },
      { type: 'line', title: 'Material cost by quarter: down from 63% to 59% of sales since Q2FY26', unit: 'Material cost (% of revenue, Screener)', x: QL, series: [{ name: 'Material cost', values: SQ.map(q => q.matPct), fmt: 'pct0' }], labels: 'all', min: 50, max: 70, source: 'Screener.in (standalone)' },
    ] },
    { p: `**Our forecast.** ${g3('dom')} in FY27-29E. FY27E is below the order-book growth because Q1FY27 revenue grew only 1.8%; FY28-29E assumes execution normalises at about 1.5-2x nominal GDP (management's aim is "2x GDP" growth). The domestic margin is not disclosed; our company margin of {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}} assumes loss provisions fall back towards FY24 levels.` },
  ],
};

const exportsCh = {
  id: 'exports', nav: 'Exports to Honeywell', kicker: 'Business line 2', title: 'Exports: a captive engineering and manufacturing arm for Honeywell, flat since FY24',
  blocks: [
    { p: `Exports are "predominantly service-oriented and contract manufacturing": engineering, software, project management and testing for Honeywell process and building projects worldwide, and products made in Pune for affiliates (AR FY26). They were ₹${n0(F26.exports)} cr in FY26 (+5.1%) after ₹${n0(F26.expFY25)} cr in FY25 (restated) and ₹1,637 cr in FY24. The biggest customers are Honeywell Middle East BV (₹${n0(RP.salesToHMEBV)} cr), Honeywell International (₹${n0(RP.salesToHII)} cr) and Honeywell Technology Solutions Qatar (₹${n0(RP.salesToQatar)} cr). The AGM notice is frank: Honeywell "on global merits decides to move manufacturing / assembly / engineering services" between sites.` },
    { pair: [
      { type: 'column', title: `Exports: ${g3('exp')} on our numbers`, unit: 'Export revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Exports', values: line('exp'), fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates' },
      { type: 'column', title: 'Sales to Honeywell International: up 46% in two years', unit: 'Related-party sales to Honeywell International (₹ crore)', x: ['FY24', 'FY25', 'FY26', 'FY27 limit'], series: [{ name: 'Sales', values: [RP.rptHistory.hiiSales.FY24, RP.rptHistory.hiiSales.FY25, RP.rptHistory.hiiSales.FY26, RP.rptLimitsFY27.hiiSales], fmt: 'num' }], labels: 'all', source: 'AGM notice 2026 (note 1 and item 5)' },
    ] },
    { callout: '**So what:** exports are steady and asset-light, but HAIL is a price-taker on them: the parent sets the transfer price and the volume. A pure-automation Honeywell could send more work to India (the FY27 sales limit is 60% above FY26 actual) or less; we assume +7-9% a year.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: the Honeywell technology and installed base are real; execution has not been',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'AR FY26; JM Financial (Nov-2025); GAM Research' } },
    { callout: '**Verdict: a narrow moat.** HAIL\'s customers buy Honeywell systems and keep them for decades, which protects services and upgrades. But on new projects it competes on price against well-funded rivals, and the FY25-26 provisions show it has been winning work it could not execute profitably. Pricing power is limited; the advantage is access, not economics.' },
  ],
};

module.exports = { domestic, exportsCh, moat };
