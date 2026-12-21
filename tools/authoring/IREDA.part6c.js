// IREDA report, part 6c: valuation continued: the regime-break discussion, the multiple sensitivity set (windows and
// factor sets), scenarios and the target/justified-P/B grids.
const X = require('./IREDA.ctx');
const { ratingFor } = require('../../src/ratings');
const { AS, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, OWN, FAC, SENS, tpAt } = X;
const MU = AS.valuation.blend.methods[0].multiple;
const up = tp => (tp / price - 1) * 100, V2 = () => pbMult * bvSep28 * 1.036;
const sTen = SENS.find(r => /^House default set aside/.test(r.label)), sBrk = SENS.find(r => /^Post-break: own since 2-Jul-2025 × government/.test(r.label));
const steps = Array.from({ length: 41 }, (_, i) => +(1 + i * 0.05).toFixed(2)), rAt = m => ratingFor(up(tpAt(m)));
const buyFrom = steps.find(m => rAt(m) === 'BUY'), sellTo = [...steps].reverse().find(m => rAt(m) === 'SELL');

const blocks = [
  { p: `**Why the government financiers are the yardstick, and the regime break we flag.** IREDA's own history since March 2024 has two halves. Until mid-2025 the stock traded at 3-6x forward book in a market-wide rally in government-owned companies (power financiers, railway and defence names), when IREDA was a retail favourite; that is where most of its ${n2(OWN.FROM.med)}x median comes from. From July 2025 it has traded at 1.8-3.0x, as the rally faded and the FY26 asset-quality shock arrived. The four government financiers (PFC, REC, IRFC, HUDCO) went through the same rally and unwinding, and now sit ${pc1(FAC.gov_pbW)} below their own medians for the same window; multiplying IREDA's median by that move takes the 2024 premium out of the target. The ten private lenders we normally use for NBFCs did not share the rally (they moved ${pc1(FAC.ten_pbW)}), so on their move the target would keep almost all of it (${sTen.mult}x, ₹${sTen.tp}). We show that, and the post-break window, as flagged sensitivity rows.` },
  { exhibit: { type: 'table', title: 'Multiple sensitivity: windows and factor sets (P/B on Sep-28E book)', head: ['Own window × factor', 'Own median', 'Factor', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENS.map((r, i) => {
    const cells = [`${r.label}${r.flag ? ' [flag]' : ''}`, `${n2(r.own)}x`, pc1(r.f), `${r.mult}x`, n0(r.tp), pc(up(r.tp)), ratingFor(up(r.tp))];
    return i === 0 ? { hl: true, cells: cells.map(c => `**${c}**`) } : cells;
  }).concat([['Street (ICICI Securities, HDFC Securities) on our Sep-28E book', '', '', `${n2(143 / bvSep28)}-${n2(150 / bvSep28)}x`, '143-150', `${pc(up(143))} to ${pc(up(150))}`, ratingFor(up(146.5))]]), source: 'Screener.in; GAM Research. Ten lenders: BAJFINANCE, CHOLAFIN, SHRIRAMFIN, MUTHOOTFIN, SBICARD, MANAPPURAM, LTF, M&MFIN, POONAWALLA, ABCAPITAL. Government financiers: PFC, RECLTD, IRFC, HUDCO. [flag] = regime-break / alternative-set rows.' } },
  { callout: `**What the range says.** Every row built on the government financiers gives 1.6-2.4x and ₹${Math.min(...SENS.filter(r => /government/.test(r.label)).map(r => r.tp))}-${Math.max(...SENS.filter(r => /government/.test(r.label)).map(r => r.tp))}; the three same-window variants (from 1-Mar-2024, from 1-Jun-2024, since listing) all give ${pbMult}x and {{dcf.tp|inr}}. Only the private-lender factor gets to ₹${Math.min(...SENS.filter(r => /ten lenders/.test(r.label)).map(r => r.tp))}-${Math.max(...SENS.filter(r => /ten lenders/.test(r.label)).map(r => r.tp))}, around or above the street's ₹143-150, and it does so by keeping the 2024 premium. Our {{dcf.tp|inr}} ({{dcf.upside|chg}}) is a ${X.rating}: IREDA is close to fair value for a ~14-15% ROE lender with lumpy credit risk.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MU.bull}x (75th percentile since Mar-2024 × the government financiers' move).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Loans +12% / +15% / +16%; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; credit cost {{F.creditCost.0|n2}}-{{F.creditCost.2|n2}}%; ROE ~{{F.roe.1|pct}}; no equity raise; ${pbMult}x Sep-28E book.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MU.bear}x (25th percentile × the same move), below today's ${n2(price / bvSep28)}x Sep-28E book.`],
  ], source: 'GAM Research' } },
  { pair: [
    { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'n2', colFmt: 'inr1', corner: 'P/B (x) \\ book (bear, base, bull)', source: 'GAM Research' },
    { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 10%, book at Sep-27E' },
  ] },
  { p: `**How sensitive the rating is.** Each 0.1x on the multiple moves the target by ~₹${n1(bvSep28 * 0.1)}. The BUY line (+15%) is at ~₹${n0(price * 1.15)} and the SELL line (−5%) at ~₹${n0(price * 0.95)}. With targets rounded to ₹10, the rating turns BUY at ${n2(buyFrom)}x or more and SELL at ${n2(sellTo)}x or less; our ${pbMult}x is inside the HOLD band, ${n2(buyFrom - pbMult)}x from BUY and ${n2(pbMult - sellTo)}x from SELL. A ~₹1,700 cr QIP at ₹110 (the most the government's cap allows) would lift Sep-28E book ~3.6% and every target in this table by about as much: the base would be ~₹${n0(V2())} before rounding, ₹${tpAt(pbMult * 1.036)} after (${pc(up(tpAt(pbMult * 1.036)))}, ${ratingFor(up(tpAt(pbMult * 1.036)))}). A QIP near today's price is the one event in our numbers that could tip the rating, though it would also cut ROE by ~1pp.` },
];

module.exports = { blocks };
