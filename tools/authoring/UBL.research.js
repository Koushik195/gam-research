// United Breweries report, part B: cover, the story in charts, and the merge of part2-6 (business, history, industry, tailwind
// test, premium, states, operations, the parent, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in UBL.ctx.js. As of 30-Sep-2026.
const X = require('./UBL.ctx');
const { F, V, SC, n0, n1, pc, price, mv, MULT, HB, epsSep, rating, withTp, medTp, shortDate, peFY28, SET_FACTOR, derate, SET, shortName, SQ, Q1, pre, ND26, FY26, YRS } = X;
const P2 = require('./UBL.part2'), P3 = require('./UBL.part3'), P4 = require('./UBL.part4'), P5 = require('./UBL.part5'), P5B = require('./UBL.part5b'), P6 = require('./UBL.part6');
const M = X.X;

const cover = {
  headline: `India's beer leader, with a real volume tailwind and seven years of flat profit; on the street's P/E method, UBL's own forward-multiple history less the FMCG de-rating gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} on the rule, with low conviction`,
  lead: `United Breweries (Heineken owns 61.5%) sells ~207 mn cases of beer a year, around half of India's market, led by Kingfisher and Heineken. Volume is growing again: the category grew 13% in Q1FY27 as states (Karnataka above all) cut beer taxes relative to spirits, and UBL's sell-out matched it. Profit has not followed for seven years: EBITDA margin 8.7% in FY26 against 17.6% in FY19; EPS before one-offs ₹${n1(pre[2026])} against ₹${n1(pre[2019])}. FY27 starts with a ₹350-400 cr war-driven cost shock (glass, cans, freight, rupee), and state receivables have turned ₹900 cr of net cash (Mar-22) into ₹${n0(ND26)} cr of net debt. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, below the street. The street values UBL on **P/E**; so do we: **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** ${MULT.base}x is UBL's own ${n1(HB.med)}x forward median since 2021 × the FMCG factor (${SET_FACTOR}%); the two-name alcobev set is too thin to use. That history was paid on depressed earnings: the street's 48-60x on our EPS gives only ~₹${n0(X.atOurs(X.mosl))}-${n0(Math.round(60 * F.eps[1] / 10) * 10)}, and the DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The volume story is real', p: `Karnataka's alcohol-in-beverage tax (from 11-May-2026) cut beer prices 20-25% and lifted sales 55% in a month; Maharashtra's category grows 20%+; UP is nearly doubling beer shops. UBL sold 9% more in Q1FY27 (sell-out +13%) and expects double-digit volume in the next two quarters. We model volume +${X.AS0.volume.growth[0]}% / +${X.AS0.volume.growth[1]}% / +${X.AS0.volume.growth[2]}% and revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'But UBL does not set its price or its costs', p: 'States set excise (about two-thirds of the shelf price) and approve base prices; Telangana froze UBL\'s price from 2019-20 until UBL stopped supplying in Jan-2025. Glass and aluminium are 40-50% of cost of goods. A ~300bp war hit to gross margin in one quarter (half recovered) shows how thin the cushion is. Premium (10-11% of revenue) turned margin-accretive only in Q1FY27.' },
    { h: 'Cash is the weak spot', p: `Operating cash flow was ₹70 cr, ₹214 cr and ₹435 cr in FY24-26 against EBITDA of ₹696-841 cr: state corporations pay late and inventory rose. Short-term loans reached ₹${n0(FY26.borrowings)} cr; the ₹10 dividend continued. On our numbers working capital (29% of sales), ~4% capex and a 65% payout keep free cash flow after dividends negative, so net debt rises.` },
    { h: 'Valuation: the rule says BUY; the evidence is split', p: `At ₹${n0(price)} UBL trades at ${n1(peFY28)}x FY28E, ${Math.abs(Math.round(X.fwdNowVsMed))}% below its ${n1(HB.med)}x forward median since 2021, and the FMCG set trades ${Math.abs(SET_FACTOR)}% below its own medians. The house rule gives ${MULT.base}x and {{dcf.tp|inr}}, above every broker (median ₹${n0(medTp)}) because the multiple, not our EPS, is high. EV/EBITDA on the same history agrees (₹${n0(mv('ev').value)}); the street's multiples and the DCF do not. We would want H2FY27 margin and cash evidence before acting on it.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'AMBER' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first full quarter of the 22-state price increases and of Karnataka\'s new tax; management expects double-digit volume.',
    'Gross margin path as the war cost (₹350-400 cr for FY27) meets price increases; glass, aluminium and freight prices.',
    'Other states adopting Karnataka-style alcohol-in-beverage taxation in their next excise policies (usually from April).',
    'UP greenfield brewery start-up (FY27) and the Ellora can line (Sep/Oct-2026).',
    'State corporation dues and working capital: whether short-term debt starts to fall.',
    'Supreme Court hearing on the ₹751.83 cr CCI penalty (no date known at 30-Sep-2026).',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Volume by quarter: Q1FY27 +9% to ~69 mn cases after a flat FY26', unit: 'Million cases (sell-in)', x: SQ.map(q => q.q), series: [{ name: 'Volume', values: SQ.map(q => q.volume), fmt: 'n1' }], labels: 'all', source: 'Equirus (company data); Q1FY27 derived from +9%' },
      { type: 'line', title: 'EBITDA margin: 17.6% (FY19) to 8-9% since FY23; we model 8.8% → 11.5%', unit: 'EBITDA margin excl. other income (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${n1(pre[2019])} (FY19), ₹${n1(pre[2026])} (FY26); ₹${n1(F.eps[2])} in FY29E`, unit: 'EPS before exceptional items (₹); FY27-29E = GAM', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map(y => Math.round(pre[y] * 10) / 10).concat(F.eps.map(e => Math.round(e * 10) / 10)), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM (UBL.mult.js)' },
      { type: 'column', title: `Net debt: ₹900 cr of net cash (Mar-22) to ₹${n0(ND26)} cr of net debt (Mar-26)`, unit: '₹ crore at March (negative = net cash)', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Net debt', values: ['2021', '2022', '2023', '2024', '2025', '2026'].map(y => X.C.netDebtHistory[y]), fmt: 'num' }], labels: 'all', source: 'Screener.in; FY26 audited results' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HB.med)}x since Apr-2021; ${n1(peFY28)}x on FY28E now`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: M.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: M.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_FACTOR)}% below its five-year P/E (median)`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...[...SET].sort((a, c) => derate[c] - derate[a]).map(shortName), 'Radico Khaitan', 'United Spirits', 'United Breweries'], series: [{ name: 'vs median', values: [...[...SET].sort((a, c) => derate[c] - derate[a]).map(s => derate[s]), derate.RADICO, derate.UNITDSPR, derate.UBL], fmt: 'pct' }], labels: 'all', highlight: 'United Breweries', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (May-Sep 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'CMP', 'Bear case', 'Street 50x on our EPS', 'GAM target', 'EV/EBITDA', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), price, SC.bear.tp, X.val(50), V.tp, Math.round(mv('ev').value), SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.premium, P3.states, P3.ops, P3.parent, P4.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
