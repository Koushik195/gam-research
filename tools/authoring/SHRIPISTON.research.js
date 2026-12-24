// SPR Auto Technologies report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, the three business lines, acquisitions, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in SHRIPISTON.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SHRIPISTON.ctx');
const { F, V, SQ, QL, bld, BL, n0, n1, price, mv, FM, sectorDr, MULT, epsSep, rating, medTp, multPost, mult12, postBreak } = X;
const P2 = require('./SHRIPISTON.part2'), P3 = require('./SHRIPISTON.part3'), P4 = require('./SHRIPISTON.part4'), P5 = require('./SHRIPISTON.part5'), P6 = require('./SHRIPISTON.part6');
const Q = X.Q1;
const r10 = v => Math.round(v / 10) * 10;

const cover = {
  headline: 'A first-class piston maker, re-rated from 5x to 25x forward earnings: the house multiple puts fair value far below the price',
  lead: `SPR Auto Technologies (formerly Shriram Pistons & Rings) is India's largest maker of pistons, rings, pins and engine valves, and since 2023 has bought businesses that do not depend on combustion engines: precision moulding, EV motors and, in Jan-2026, Grupo Antolin's Indian interiors and lighting companies. Revenue grew 23% a year over FY21-26 and Q1FY27 revenue rose 53% (~16% without Antolin), but owners' profit rose only 8% on acquisition interest and a ₹30 cr commodity hit. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E on the post-QIP share count, in line with Motilal Oswal for FY27E and 7-8% below it for FY28-29E. Both brokers value SPR on **P/E on one-year-forward EPS** (25-30x). The house rule (its own forward P/E median since Apr-2021, ${n1(FM.median)}x, cut by the ${Math.abs(sectorDr).toFixed(1)}% auto-component de-rating) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The stock re-rated after FY24 as its shareholder base widened twelvefold; on the post-FY24 window alone the multiple would be ${multPost}x (₹${n0(r10(multPost * epsSep.base))}), still a SELL. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The core is a cash machine', p: 'The standalone business (pistons, rings, pins, valves, liners; ₹3,527 cr in FY26, 79% of revenue) earns ~21% EBITDA margins, grew 11% in FY26 against ~6-7% for its end markets and 12.7% in Q1FY27, and has funded every rupee of capex since FY21 with cash to spare. Hybrids, CNG and flex-fuel engines need new coatings that carry higher prices, and global rivals are exiting.' },
    { h: 'The acquisitions dilute margins and returns', p: `Antolin's Indian companies (₹1,314 cr pro forma FY26 revenue, ₹8.6 cr profit) cost ₹1,708 cr and earn early-teens margins at best; goodwill is ₹1,323 cr. Group EBITDA margin fell from 20.8% (FY24) to 17.5% in Q1FY27 and Screener ROCE from 28% to 21%. We model the margin back to {{F.ebitdaMargin.2|pct}} by FY29E as interiors improve.` },
    { h: 'Growth slows after the Antolin step-up', p: `Revenue +{{F.salesGrowth.0|pct0}} in FY27E (a full year of Antolin), then +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}}. EPS grows ~${Math.round(X.epsCagrFwd)}% a year over FY26-29E, after ~43% a year over FY21-26 from a low base. The ₹1,000 cr QIP (5.3% dilution) is cash for more deals; we do not model any.` },
    { h: 'Valuation: the price assumes the re-rating is permanent', p: `At ₹${n0(price)} the stock trades at ${n1(price / F.eps[1])}x our FY28E and ${n1(X.sepNow)}x Sep-28E EPS. Its forward P/E median since Apr-2021 is ${n1(FM.median)}x (${n1(postBreak)}x since Apr-2024) and auto-component stocks sat ${Math.abs(sectorDr).toFixed(1)}% below their five-year medians on 30-Sep-2026. Even the last twelve months' median (${mult12}x de-rated) gives ₹${n0(r10(mult12 * epsSep.base))}. The street's ₹4,850-6,150 needs 25-30x.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): recovery of the ₹30 cr Q1 commodity hit, interiors margin (management: "early teens"), standalone growth against production.',
    'Use of the ₹1,000 cr QIP money: management has said it is for growth including acquisitions; the price and returns of the next deal matter more than its size.',
    'NCD repayments: ₹500 cr due ~18 months and ₹500 cr ~24 months after the Jan-2026 issue; interest falls as they are repaid (our ₹130 / 85 / 45 cr).',
    'Festive-season production (Oct-Dec 2026) and the GST-boosted base from Q3FY27 for two-wheelers and cars.',
    'EV adoption in two-wheelers and cars versus management\'s 15-17% by 2030: the key long-term variable for ~60% of revenue.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yoyQ = X.M.quarterly.sales.map((s, i, a) => (i >= 4 ? Math.round((s / a[i - 4] - 1) * 1000) / 10 : null)).slice(-8);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹4,459 cr in FY26; ₹${n0(F.sales[2])} cr by FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E (FY27E includes a full year of the Antolin companies)' },
      { type: 'column', title: 'Growth jumped to ~50% when Antolin was consolidated', unit: 'Revenue growth year on year (%), as reported', x: X.M.quarterly.labels.slice(-8), series: [{ name: 'Revenue growth', values: yoyQ, fmt: 'pct' }], labels: 'all', source: 'Quarterly results as reported; Antolin companies consolidated from 8-Jan-2026 (ex-Antolin Q1FY27 growth ~16%)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Subsidiaries: from 14% to 36% of revenue in a year', unit: 'Revenue per quarter (₹ crore)', x: QL, series: [{ name: 'Standalone (engine parts)', values: SQ.map(q => q.standalone), fmt: 'num' }, { name: 'Subsidiaries', values: SQ.map(q => q.subsidiaries), fmt: 'num' }], minLabel: 100, source: 'Q4FY26 and Q1FY27 presentations (subsidiaries = consolidated less standalone)' },
      { type: 'stacked', title: 'Our build: legacy still ~60% of revenue in FY29E', unit: 'Revenue by business line (₹ crore)', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [
        { name: 'Legacy engine parts', values: [BL.base.legacy, ...bld.map(r => Math.round(r.legacy))], fmt: 'num' },
        { name: 'Interiors & lighting', values: [BL.base.interiors, ...bld.map(r => Math.round(r.interiors))], fmt: 'num' },
        { name: 'Moulding, EV motors & others', values: [BL.base.others, ...bld.map(r => Math.round(r.others))], fmt: 'num' }], minLabel: 300, source: 'Company (FY26; interiors from 8-Jan-2026); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 20.8% peak in FY24, ~18-19% with the acquisitions', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 24, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: `EPS: ₹19.9 in FY21, ₹${n1(F.eps[2])} by FY29E`, unit: 'EPS (₹; FY26 onwards on post-QIP shares)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~5x in 2022, ${n1(X.fwdNow)}x now; median ${n1(FM.median)}x since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: FM.series.map(x => x[0]), series: [{ name: 'Forward P/E', values: FM.series.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...X.ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 13-May and 24-Sep-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.lines, P3.deals, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
