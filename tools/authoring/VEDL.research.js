// VEDL report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in VEDL.ctx.js; forecast and
// valuation figures are live tokens where the engine has them.
const X = require('./VEDL.ctx');
const { F, V, SQ, QL, n0, n1, n2, pc, price, mcap, HZV, HZ_TP, LT, DISC, DS, now, hist, rating, medTp, ST, buys, sells, SP, shares, hzShare, seg } = X;
const P2 = require('./VEDL.part2'), P3 = require('./VEDL.part3'), P4 = require('./VEDL.part4'), P5 = require('./VEDL.part5'), P6 = require('./VEDL.part6');

const cover = {
  headline: 'A discounted Hindustan Zinc, discounted for reasons: HOLD',
  lead: `Since the 1-May-2026 demerger, Vedanta Ltd is mostly a holding company: its 60.71% of Hindustan Zinc (HZL) is ${n1(hzShare * 100)}% of what it owns, alongside Gamsberg in South Africa, a break-even copper business and a land bank it plans to demerge. On 30-Sep-2026 its market value (₹${n0(mcap)} cr) was below the HZL stake alone (₹${n0(HZV)} cr). We forecast owners' EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, HZL as in our own HZL report. The street values Vedanta as **HZL at market less a holding-company discount**; the house rule takes that discount from Vedanta's own trading since the demerger: **median ${n1(DS.med)}%, so ${DISC.base}%**, on a look-through value of ₹${n0(LT.base / shares)} a share: **{{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** Bull {{scen.bull.tp|inr}} (${DISC.bull}% discount); bear {{scen.bear.tp|inr}} (${DISC.bear}%, the 30-Sep level).`,
  arguments: [
    { h: 'HZL is the whole story', p: `Zinc India was 94% of FY26 EBITDA and 96% of Q1FY27's (₹${n0(SQ.at(-1).zincEbitda)} cr of ₹${n0(SQ.at(-1).ebitda)} cr). We take HZL at its 30-Sep price (₹${X.HZ_PX}); our own HZL target is ₹${HZ_TP} (HOLD), so we see no upside from HZL itself. Each 10% on HZL moves our value by ~₹${n0(X.SENS.hzPer10)} a share.` },
    { h: 'Gamsberg is the only growth outside it', p: `Phase 2 charged first ore in Aug-2026 and takes Zinc International to ~450 ktpa over 12-18 months. We assume ${X.AS.ziBuild.kt.join(' / ')} kt and EBITDA of ₹${seg('zi').adjEbitda.map(n0).join(' / ')} cr for FY27-29E, below management's ~US$300-500 mn. Copper earns nothing today; its promised margin is mostly a lower brand fee to the promoter.` },
    { h: 'The discount has widened for reasons', p: `Vedanta traded at a ${n1(DS.min)}% discount in late May and ${n1(now.disc)}% on 30-Sep. In between: an Enforcement Directorate FEMA search at the company's premises (1-3 Jun), SEBI observations on HZL's related-party approvals, short-seller allegations (management: baseless), Vedanta Resources selling 1.7% of Vedanta, and a 3% brand fee to the parent to 2038. Our base assumes only a return to the ${n1(DS.med)}% median.` },
    { h: 'Why we are below the street', p: `${buys} of ${ST.length} houses are positive and the median target is ₹${n0(medTp)}, which implies a ~${Math.round((1 - medTp * shares / LT.base) * 100)}% discount on our look-through value. We have no evidence that the discount should be narrower than it has been since the demerger, and the governance flags are RED.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'RED' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first full quarter without the demerged businesses; Gamsberg Phase 2 output.',
    'Any further communication on the Enforcement Directorate search (results note 8(b)).',
    'A first dividend as demerged Vedanta (management: model a 3-5% yield).',
    'The real-estate demerger into Vedanta Property Platforms (NCLT, 9-12 months from Jul-2026).',
    'HZL: silver and zinc prices, and its board decision on the ~650 ktpa smelter (targeted 3QFY27 in our HZL report).',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'hbar', title: `Look-through value: HZL is ${n1(hzShare * 100)}%`, unit: '₹ per share', x: SP.map(p => p.name.replace(/ \(.*\)/, '').replace(': 60.71% stake at market', ' (60.71%)')), series: [{ name: 'Value', values: SP.map(p => Math.round(p.perShare)), fmt: 'num' }], labels: 'all', source: 'GAM Research; HZL at the 30-Sep-2026 close' },
      { type: 'line', title: `Discount to look-through value: ${n1(DS.min)}% to ${n1(now.disc)}%`, unit: 'Discount (%)', x: hist.map(h => h.d), series: [{ name: 'Discount', values: hist.map(h => Math.round(h.disc * 10) / 10), fmt: 'pct' }], labels: 'last', lines: [{ v: Math.round(DS.med * 10) / 10, text: `Median: ${n1(DS.med)}%` }], source: 'NSE prices (Screener.in weekly closes); company net debt; GAM Research' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Quarterly EBITDA: Zinc India does the work', unit: '₹ crore (company definition)', x: QL, series: [{ name: 'Zinc India', values: SQ.map(q => q.zincEbitda), fmt: 'num' }, { name: 'Zinc International', values: SQ.map(q => q.ziEbitda), fmt: 'num' }, { name: 'Copper', values: SQ.map(q => q.cuEbitda), fmt: 'num' }], minLabel: 1000, source: 'Vedanta results and presentations (Q2FY26 derived)' },
      { type: 'column', title: `EPS: ₹18 in FY26 (continuing), ₹${Math.round(F.eps[0])} in FY27E`, unit: 'EPS (₹, owners)', x: 'fin.labels', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Vedanta results (FY26 continuing); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Vedanta has lagged HZL since the ex-date', unit: 'Index (8-May-2026 = 100)', x: hist.map(h => h.d), series: [{ name: 'Vedanta', values: hist.map(h => Math.round(h.p / hist[0].p * 1000) / 10), fmt: 'n1' }, { name: 'Hindustan Zinc', values: hist.map(h => Math.round(h.hz / hist[0].hz * 1000) / 10), fmt: 'n1' }], labels: 'last', source: 'NSE prices (Screener.in weekly closes; 30-Sep NSE close)' },
      { type: 'column', title: 'Zinc International mined metal: 225 kt (FY26) to 400 kt (FY29E) in our numbers', unit: 'Mined metal (kt)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Mined metal', values: [X.SA[0].ziKt, X.SA[1].ziKt, ...X.AS.ziBuild.kt], fmt: 'num' }], labels: 'all', source: 'Vedanta presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt: group vs outside HZL (Jun-2026)', unit: '₹ crore', x: ['Group', 'Outside HZL'], series: [{ name: 'Net debt', values: [X.Q1.netDebt, X.NDX], fmt: 'num' }], labels: 'all', source: 'Vedanta Q1FY27 presentation (30-Jul-2026)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 16-May to 31-Jul-2026 (median ₹${n0(medTp)}), GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.zincIndia, P3.zincInt, P3.copperOthers, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
