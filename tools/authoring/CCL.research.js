// CCL Products report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// B2B, B2C, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement
// notes). Shared inputs in CCL.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}) or computed from the
// model. As of 30-Sep-2026.
const X = require('./CCL.ctx2');
const { F, V, SC, A, b, n0, n1, n2, pc1, price, mv, MULT, HB, HW, WIN, SENS, FM, rating, withTp, medTp, shortDate, SET, derate, shortName, SET_PE, k, epsSep, val, fy26, fy25, SEGF, YRS, peFY28, peSep28, ownDr, epsRep, epsCagrFwd, C, D, streetAt, fx26, ebExFx26 } = X;
const P2 = require('./CCL.part2'), P2B = require('./CCL.part2b'), P3 = require('./CCL.part3'), P3B = require('./CCL.part3b'), P4 = require('./CCL.part4'), P4B = require('./CCL.part4b'), P5 = require('./CCL.part5'), P5B = require('./CCL.part5b'), P6 = require('./CCL.part6');

const cover = {
  headline: 'A good instant-coffee manufacturer priced near its own history while India\'s staples leaders sit ~28% below theirs: on the house rule the multiple falls to {{as.valuation.blend.methods.0.multiple.base|n1}}x and the target to {{dcf.tp|inr}}',
  lead: `CCL Products makes private-label instant coffee for brands and retailers in 110+ countries from 77,000 t of capacity in India and a tax-exempt Vietnam, and sells its own Continental Coffee in India (₹${n0(fy26.b2cRev)} cr, #3 brand). FY26 revenue rose 43.5% to ₹${n0(fy26.totRev)} cr, half of it green-coffee price; EPS rose 25% to ₹29.1 on ~19% volume growth, a richer freeze-dried mix (~₹140 of EBITDA a kilo) and a ₹${n0(fx26)} cr FX gain; Q1FY27 added ~20% volume and +61% profit as debt fell. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (~${Math.round(epsCagrFwd)}% a year), close to the street. The brokers value CCL mainly on **P/E (Axis 23x, IDBI 25x)**, so we do too. CCL's median one-year-forward P/E since April 2021 is ${n1(HB.med)}x; with no listed instant-coffee peer, the thin-peer rule applies the FMCG set's move, ${Math.abs(SET_PE)}% below its five-year medians: **${MULT.base}x Sep-28E EPS of ₹${n2(epsSep)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The flag: CCL's own forward multiple is only ~${Math.abs(Math.round(ownDr))}% below its median, and without the sector factor the value is ~₹${n0(val(SENS.noFactor))}. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real manufacturing franchise', p: 'Scale in every format, two countries, 1,000+ blends, no big customer: CCL is the independent that large private-label programmes can rely on, and it earned ~16-22% on capital through a full capex cycle.' },
    { h: 'Profit follows tonnes, not coffee prices', p: `Cost-plus pricing means FY26's +43.5% revenue was half price, and Q1FY27's realisation fell 6% while profit rose. We model volume +15% / +13% / +11% and flat-then-rising EBITDA per kilo; ₹${n0(fx26)} cr of FX gain in FY26 is the soft spot.` },
    { h: 'The harvest phase, then the next build', p: 'Capex falls to ₹25-50 cr in FY27, net debt from ₹1,716 cr to ₹963 cr already; but at ~15% volume growth capacity is tight by FY29, and working capital (~32% of revenue) swings with every coffee cycle.' },
    { h: 'Valuation: the street pays its history', p: `At ${n1(peFY28)}x FY28E the stock is ~${Math.abs(Math.round(ownDr))}% below its ${n1(HB.med)}x median; the FMCG set is ${Math.abs(SET_PE)}% below its own. The rule gives ${MULT.base}x and {{dcf.tp|inr}}; the brokers' 23-25x on our EPS ₹${n0(streetAt.axis)}-${n0(streetAt.idbi)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): volume against the 15% guide, EBITDA per kilo, and whether the FX gain repeats.',
    'Vietnam\'s robusta harvest (Nov-Dec) and El Niño: coffee prices drive CCL\'s working capital and debt.',
    'A capacity decision: brownfield or a tie-up as utilisation passes ~75%.',
    'Continental\'s run-rate against the ₹550-600 cr FY27 guide.',
    'US trade: the 10% Section 301 duty on India and any change to the coffee exemption.',
    'The rupee: a stable rupee removes FY26\'s ₹78 cr tailwind.',
  ],
};

const segRevs = key => [Math.round(fy25[`${key}Rev`]), Math.round(fy26[`${key}Rev`]), ...SEGF[key].revenue.map(Math.round)];
const EPSX = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const sortedPeers = [...SET].sort((a, c) => derate[c].pe - derate[a].pe);
const FS = FM.series;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue by business: B2B is nine-tenths and stays ~87% in FY29E', unit: 'Revenue (₹ crore); FY25-26 company/Keynote split, FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [['b2b', 'B2B instant coffee'], ['b2c', 'B2C (Continental)']].map(([kk, nm]) => ({ name: nm, values: segRevs(kk), fmt: 'num' })), minLabel: 1e9, source: `Keynote (14-May-2026); Q4FY26 call; GAM. FY29E: B2B ₹${n0(SEGF.b2b.revenue[2])} cr, B2C ₹${n0(SEGF.b2c.revenue[2])} cr` },
      { type: 'column', title: `EPS: ₹13.7 (FY21) to ₹29.1 (FY26); we forecast ~${Math.round(epsCagrFwd)}% a year with falling interest`, unit: 'EPS (₹); FY27-29E = GAM', x: [...EPSX, ...YRS], series: [{ name: 'EPS', values: [...EPSX.map(fy => epsRep[2000 + +fy.slice(2)]), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM' },
    ] },
    { pair: [
      { type: 'column', title: 'Robusta doubled from 2023 to early 2025, then fell back; CCL\'s revenue followed, its profit per kilo did not', unit: 'ICO Robustas group indicator, monthly average (US cents/lb)', x: C.coffeePrices.rows.map(r => r[0]), series: [{ name: 'Robusta', values: C.coffeePrices.rows.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'ICO Coffee Market Reports' },
      { type: 'column', title: 'EBITDA per kilo: ~₹125-130 to ~₹140 on freeze-dried mix and small packs', unit: 'EBITDA per kg (₹), management and ICRA, rounded (FY25 = midpoint of ₹125-130; Q3FY26 = midpoint of ₹135-140)', x: ['FY25', 'Q3FY26', 'Q4FY26', 'FY26', 'Q1FY27'], series: [{ name: '₹/kg', values: [127.5, 137.5, 130, 140, 140], fmt: 'num' }], labels: 'all', min: 100, source: 'Q4FY26 and Q1FY27 calls; ICRA (30-Jul-2026); Keynote' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~18x in 2021-22, 20-28x since; five-year median ${n1(HB.med)}x`, unit: 'Price ÷ next full-year EPS (x), every 5th weekly close (house series)', x: FS.map(x => x[0]), series: [{ name: 'Forward P/E', values: FS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_PE)}% below its five-year P/E medians; CCL ~${Math.abs(Math.round(ownDr))}% below its own`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%); CCL on forward P/E (FY28E)', x: [...sortedPeers.map(shortName), 'CCL (forward)'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s].pe), Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'CCL (forward)', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'IDBI 25x on GAM EPS', 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), Math.round(streetAt.idbi), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Axis Securities, Choice (29-Jul-2026); IDBI Capital (28-Jul-2026); Keynote (14-May-2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks, no-factor view and scenarios', unit: '₹ per share', x: ['Bear case', 'DCF', 'EV/EBITDA cross-check', 'GAM target', 'Own move instead of sector', 'No sector factor', 'Bull case', 'CMP'], series: [{ name: 'Value', values: [SC.bear.tp, Math.round(mv('dcf').value), Math.round(mv('ev').value), V.tp, val(SENS.own), val(SENS.noFactor), SC.bull.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2B.industry, P2B.tailwind, P3.b2b, P3B.b2c, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
