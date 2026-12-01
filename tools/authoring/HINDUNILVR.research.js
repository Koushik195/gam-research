// HUL report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// four segment chapters, the parent, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// risks, glossary, statement notes). Shared inputs in HINDUNILVR.ctx.js. Forecast and valuation figures are live tokens
// ({{...}}) or computed from the model, so they follow assumptions.json. As of 30-Sep-2026.
const X = require('./HINDUNILVR.ctx');
const { F, V, SC, n0, n1, pc, pc1, SQ, price, mv, MULT, HB, sBaseWk, epsSep, rating, withTp, peFY28, peSep28, SET_FACTOR, ownDr, ownDrScr, derate, SET, shortName, shortDate, SK, SNAME, SEGF, YRS, fy26, Q1, CONS, medTp, netCashCo, EX = X.C.exceptional.rows } = X;
const P2 = require('./HINDUNILVR.part2'), P3 = require('./HINDUNILVR.part3'), P3B = require('./HINDUNILVR.part3b'), P4 = require('./HINDUNILVR.part4'), P4B = require('./HINDUNILVR.part4b'), P5 = require('./HINDUNILVR.part5'), P5B = require('./HINDUNILVR.part5b'), P6 = require('./HINDUNILVR.part6');
const PEAK = Math.max(...X.S.charts.price.Price.filter(([d]) => d >= '2024-01-01' && d <= X.ASOF).map(([d, p]) => (d < X.RECORD ? p / X.SCR_F : p))), fromPeak = (price / PEAK - 1) * 100;

const cover = {
  headline: 'The leader is growing volumes again, but the market no longer pays 55x for it: on the street\'s P/E method, with the FMCG de-rating applied, HUL has {{dcf.upside|chg}} upside',
  lead: `Hindustan Unilever (HUL), 61.9% owned by Unilever, is India's largest consumer-goods company: ₹${n0(fy26.totRev)} cr of FY26 revenue from Home Care (37%), Beauty & Wellbeing (23%), Foods (22%) and Personal Care (15%), #1 in categories making up more than 90% of turnover. After two years of ~2% underlying growth, a new CEO (Aug-2025) has restarted volumes: USG rose from 3% in H1FY26 to ${Q1.usgPct}% in Q1FY27 with ${Q1.uvgPct}% volume growth. The portfolio has been reshaped (ice cream demerged in Dec-2025; Minimalist and OZiva bought for ₹3,489 cr), and an oil shock since Mar-2026 tests margins, now guided to 22-24%. EPS before one-offs grew only 4.7% a year in FY21-26; we forecast ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (~${n1(X.epsCagrFwd)}% a year), a little below consensus. At ₹${n0(price)} the stock is ${Math.abs(Math.round(fromPeak))}% below its 2024-26 high and trades at ${n1(peSep28)}x Sep-28E EPS against a ${n1(HB.med)}x forward median since 2021, while the FMCG set trades ${Math.abs(SET_FACTOR)}% below its own medians. The street values HUL on **P/E** (40-50x). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (the ${n1(HB.med)}x median × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(4)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real, broad-based volume revival, but only three quarters old', p: `UVG was 4%, 6% and ${Q1.uvgPct}% in the last three quarters, across Home Care (USG 14% in Q1FY27), Beauty & Wellbeing (12%) and Foods (7%), across channels (quick commerce +40-50%) and in both rural and urban India. It followed price cuts in FY25-26, the Sep-2025 GST cut (passed on in full) and sharper execution. Soaps are the exception (volumes down after two years of palm-oil inflation). We model revenue +{{F.salesGrowth.0|pct}} in FY27 and ~8% after.` },
    { h: 'A sharper portfolio, built around premium and liquids', p: 'Ice cream (₹1,793 cr of revenue, no profit) went to shareholders as Kwality Wall\'s; Minimalist (~₹850-1,000 cr annualised) and the rest of OZiva were bought; ₹2,000 cr of capex goes into liquid detergents, bodywash and premium beauty, and capex steps up to ~3% of turnover. Beauty & Wellbeing is now the profit engine (EBIT ₹4,161 cr, ~28% margin) alongside Home Care.' },
    { h: 'Margins: protected, not expanding', p: `The oil shock (Brent $100-120 at times, rupee past ₹95) brought ~10% input inflation in Q1FY27 against ~5% price; HUL held 23.0% (company basis) through savings and lower non-working media. The new 22-24% band and "500bp of fuel for growth" say savings will be reinvested. Fees to Unilever take 3.2% of turnover and the agreement renews in Jan-2028. We model {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}} on revenue.` },
    { h: 'Valuation: fair once the sector de-rating is applied', p: `HUL trades at ${n1(peFY28)}x FY28E, ${Math.abs(Math.round(X.fwdNowVsMed))}% below its ${n1(HB.med)}x forward median, in line with the FMCG set's ${SET_FACTOR}% de-rating. The house rule gives ${MULT.base}x and {{dcf.tp|inr}}, below the street median target of ₹${n0(medTp)} because our multiple applies the de-rating and our EPS is lower. A DCF at an 11.3% cost of equity gives only ₹${n0(mv('dcf').value)}: the price still assumes a low discount rate for a safe franchise.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter after the investor day; a weak GST-hit base flatters growth; watch Home Care margins and soap volumes.',
    'Crude, palm-oil and tea prices and HUL\'s next round of price increases; the monsoon outcome and El Nino effects on rural demand in H2FY27.',
    'FY27 interim dividend (usually declared with Q2 results) and any change in payout as capex rises to ~3% of turnover.',
    'Bolt-on acquisitions and the buy-out of the remaining 9.5% of Minimalist (₹618 cr liability at Mar-2026).',
    'Renewal of the royalty and central-services agreement with Unilever (current agreement runs to Jan-2028).',
    'Quick-commerce trade terms and competition from value brands in liquid detergents and D2C beauty.',
  ],
};

const sortedPeers = [...SET].sort((a, c) => derate[c] - derate[a]);
const usgQ = SQ.filter(q => q.usgPct != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Underlying sales growth: 2% (Q2FY26) to ${Q1.usgPct}% (Q1FY27)`, unit: 'USG, YoY (%)', x: usgQ.map(q => q.q), series: [{ name: 'USG', values: usgQ.map(q => q.usgPct), fmt: 'pct' }, { name: 'UVG', values: usgQ.map(q => q.uvgPct ?? null), fmt: 'pct' }], labels: 'all', source: 'HUL results decks and calls (UVG for Q2FY26 not disclosed separately; H1FY26 2%)' },
      { type: 'stacked', title: 'Revenue by segment: Beauty & Wellbeing grows fastest in our build', unit: 'Revenue (₹ crore); FY26 actual, FY27-29E GAM; Others (~3%) not shown', x: ['FY26', ...YRS], series: SK.filter(k => k !== 'ot').map(k => ({ name: SNAME[k], values: [fy26[`${k}Rev`], ...SEGF[k].revenue.map(Math.round)], fmt: 'num' })), minLabel: 1e9, source: `AR FY26 note 48; GAM estimates. FY29E: Home Care ₹${n0(SEGF.hc.revenue[2])} cr, Beauty & Wellbeing ₹${n0(SEGF.bw.revenue[2])} cr, Foods ₹${n0(SEGF.fd.revenue[2])} cr, Personal Care ₹${n0(SEGF.pc.revenue[2])} cr` },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: ~23% for four years; we hold 22.8-23.3%', unit: 'EBITDA margin on revenue (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 28, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'EPS before one-offs: ₹31.8 (FY20) to ₹43.9 (FY26); ~9% a year next', unit: 'EPS before exceptional items (₹); FY27-29E = GAM', x: [...EX.map(e => e.fy), ...YRS], series: [{ name: 'EPS', values: [...EX.map(e => e.epsBei), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY25-26; GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x on FY28E vs a ${n1(HB.med)}x median since 2021`, unit: 'Ex-ice-cream price ÷ next full-year EPS before one-offs (x), weekly', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices; EPS before one-offs; GAM estimates FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_FACTOR)}% below its five-year P/E (median)`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'HUL (Screener)'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), ownDrScr], fmt: 'pct' }], labels: 'all', highlight: 'HUL (Screener)', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press summaries (Jul-Sep 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'CMP', 'EV/EBITDA', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), SC.bear.tp, price, Math.round(mv('ev').value), V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.homecare, P3.beauty, P3.personal, P3.foods, P3B.parent, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
