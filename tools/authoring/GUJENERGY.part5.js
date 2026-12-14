// Gujarat Energy report, part 5: the street and the valuation (sum of the parts on Sep-28E EV/EBITDA; P/E and DCF
// cross-checks; sensitivity; scenarios; peers). Derivation in GUJENERGY.ctx.js (PLAYBOOK §4, §7c).
const X = require('./GUJENERGY.ctx');
const { D, F, n0, n1, n2, pc, pc1, half, price, sh, OWN, OWNCO, PEOWN, MV, MULT, PEMULT, TRX, EPX, WX, evW, ev5, EVMED5, EVMEDW, P, USED, shortName, SP, ST, medTp, rating, tpOf, OWN21, OWN21A, OWN12, X21, X12, INV, nc27, netCash26, invVal, daily, now, mvl } = X;
const fmtD = d => d.split('-').reverse().join('-'), epsSep = (F.eps[1] + F.eps[2]) / 2, k = 1 + MV.w / 100, x1 = v => `${n1(v)}x`;
const row = (nm, what, o) => { const r = tpOf(o); return [nm, what, n0(r.tp), pc1(r.up), r.r === rating ? r.r : `**${r.r}**`]; };
const e28 = kk => F.seg[kk].adjEbitda[1], cash27 = nc27 - INV.book - INV.other;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one BUY, two HOLDs, middle target ₹${n0(medTp)}`,
  blocks: [
    { p: `Three targets stood on 30-Sep-2026 that count the company without its pipelines, all dated 12-Aug-2026. The middle one is ₹${n0(medTp)}, ${n1((medTp / price - 1) * 100)}% above the price. All three add up the parts. They agree on profit and disagree on what the cash and the trading arm are worth.` },
    { exhibit: { type: 'table', title: 'Targets on today\'s company', head: ['Broker', 'Rating', 'Target (₹)', 'Before (₹)', 'How they get there'], wide: [4], rows: ST.map(s => [s.broker, s.rating, n0(s.tp), n0(s.prevTp), s.method.replace(/Rs/g, '₹')]), source: 'Broker notes of 12-Aug-2026. MOSL\'s and BOB\'s earlier targets were set with the pipeline shares attached; PL\'s ₹293 (8-Jul-2026) was already without them.' } },
    { exhibit: { type: 'table', title: 'Older targets: not comparable, not used', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'What it covered'], wide: [4], rows: D.street.before.map(s => [s.broker, fmtD(s.date), s.rating, n0(s.tp), s.basis]), source: 'Broker notes as dated. An average target of ₹450 from 29 analysts (StockAnalysis, 22-Jun-2026) also dates from before the pipelines left.' } },
    { exhibit: { type: 'table', title: 'Weak points in our own case', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c.replace(/Rs/g, '₹')]), source: 'GAM Research' } },
    { callout: '**Where we stand:** our profit forecasts are close to MOSL and PL. PL counts only ₹740 cr of cash, which we think is too low; MOSL values city gas at 10x, which the market has not paid since the pipelines left.' },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: {{dcf.tp|inr}}, of which about a third is cash and investments`,
  blocks: [
    { h: 'What we did' },
    { p: `We add up the parts, as all three brokers do. City gas gets **${x1(MULT.base)}** September 2028 EBITDA, gas trading **${x1(TRX.base)}**. We add the cash and the stakes. The city gas multiple comes from the share price itself: since the pipeline shares left on 2-Jul-2026, the market has paid ${x1(OWN.med)} on the median day. At ₹${n2(price)} it pays ${x1(now.m)}.` },
    { exhibit: { type: 'table', title: 'Sum of the parts', head: ['Part', 'Basis (₹ cr)', 'Multiple', 'Value (₹ cr)', '₹ a share'], rows: [
      ...SP.map(p => [p.name, p.metric == null ? '–' : `${p.metric < 0 ? '−' : ''}${n0(Math.abs(p.metric))}`, p.mult ? x1(p.mult) : '–', `${p.value < 0 ? '−' : ''}${n0(Math.abs(p.value))}`, p.perShare < 0 ? `−${n1(-p.perShare)}` : n1(p.perShare)]),
      { hl: true, cells: ['**Total, and target rounded to ₹5**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|inr}}**'] },
    ], source: `GAM Research. Basis is Sep-28E EBITDA (half FY28E, half FY29E); net cash and investments are the average of March 2027 and March 2028, of which stakes ₹${n0(INV.book + INV.other)} cr at book. ${n2(sh)} crore shares.` } },
    { h: `Where ${x1(MULT.base)} comes from` },
    { exhibit: { type: 'table', title: 'From the share price to the city gas multiple', head: ['Step', 'Working', 'Result'], wide: [1], rows: [
      ['1. Market value on a day', `Price × ${n2(sh)} cr shares. Median price since 2-Jul-2026: ₹${n0(X.pxMed)}`, `₹${n0(X.pxMed * sh)} cr`],
      ['2. Take out cash and stakes', `Net cash of ₹${n0(netCash26)} cr (Mar-2026) and stakes of ₹${n0(invVal)} cr (0.8x book, plus small holdings)`, `₹${n0(X.pxMed * sh - netCash26 - invVal)} cr`],
      ['3. Take out trading, E&P, wind', `FY28E EBITDA of ${n0(e28('trd'))} × ${x1(TRX.base)}, ${n0(e28('ep'))} × ${x1(EPX.base)}, ${n0(e28('wind'))} × ${x1(WX.base)}`, `₹${n0(X.pxMed * sh - netCash26 - invVal - TRX.base * e28('trd') - EPX.base * e28('ep') - WX.base * e28('wind'))} cr`],
      ['4. Divide by city gas EBITDA', `FY28E city gas ₹${n0(e28('cgd'))} cr less central costs ₹${n0(-F.unalloc[1])} cr. Repeated for all ${OWN.n} daily closes`, `Median **${n2(OWN.med)}x** (middle half: ${n1(OWN.p25)}-${n1(OWN.p75)}x)`],
      ['5. Sector move, same three months', `${USED.map(s => `${shortName(s)} ${pc1(evW[s])}`).join(', ')}`, `Median **${pc1(MV.w)}**`],
      ['6. Multiply and round to a half', `${n2(OWN.med)} × ${k.toFixed(3)} = ${n2(OWN.med * k)}`, `**${x1(MULT.base)}**`],
      ['7. Bull and bear', 'Bull: no sector move. Bear: 25th percentile with the move', `${x1(MULT.bull)} and ${x1(MULT.bear)}`],
    ], source: 'Screener.in daily closes; annual report FY26; peers at 30-Sep-2026 closes against their own medians since 2-Jul-2026; GAM estimates' } },
    { pair: [
      { type: 'line', title: 'What the price has implied for city gas', unit: 'EV ÷ FY28E EBITDA (x)', x: daily.map(r => r.lab), series: [{ name: 'Implied city gas multiple', values: daily.map(r => Math.round(r.m * 100) / 100), fmt: 'x' }], labels: 'last', lines: [{ v: OWN.med, text: `Median ${x1(OWN.med)}` }], source: 'Screener.in daily closes from 2-Jul-2026; GAM Research' },
      { type: 'hbar', title: 'Target against the checks', unit: '₹ a share', x: ['Sum of the parts (target)', 'P/E', 'DCF', 'Street middle target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mvl('sotp').value), Math.round(mvl('pe').value), Math.round(mvl('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'Sum of the parts (target)', source: 'GAM Research; broker notes' },
    ] },
    { h: 'The history question' },
    { p: `Our house rule starts each stock's own history in April 2021, or at a listing or demerger if that is later. The pipelines left in July 2026, so we use the three months since. This is a short window, and the choice matters a great deal. From April 2021 to April 2026 the old Gujarat Gas, a pure city gas company, traded at a median of ${x1(OWN21.med)} one-year-forward EBITDA. With the sector\'s five-year move (${pc1(MV.y5)}) that would be ${x1(X21)} and a value of ₹${n0(tpOf({ c: X21 }).tp)}.` },
    { p: `We do not use the old multiple for the target, for three reasons. Morbi's volume is lower and less certain than in 2021-24. The trading arm, the cash pile and the stakes were not there. And investors have had three months to pay the old price and have not. But it shows where the upside lies if the company proves its earnings are steady.` },
    { exhibit: { type: 'table', title: 'What changes the answer', head: ['If instead…', 'Change', 'Value (₹)', 'vs price', 'Rating'], wide: [0, 1], rows: [
      { hl: true, cells: ['**Our target**', `${x1(MULT.base)} city gas, ${x1(TRX.base)} trading`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `**${rating}**`] },
      row('**Old Gujarat Gas history since April 2021** (main alternative)', `City gas ${x1(X21)}`, { c: X21 }),
      row('Old history, last 12 months only (May 2025 to April 2026)', `City gas ${x1(X12)} (median ${x1(OWN12.med)})`, { c: X12 }),
      row('Sector move over five years, not three months', `${pc1(MV.y5)}; still ${x1(half(OWN.med * (1 + MV.y5 / 100)))}`, { c: half(OWN.med * (1 + MV.y5 / 100)) }),
      row('City gas peers only, five-year move', `${pc1(MV.cgd5)}; city gas ${x1(half(OWN.med * (1 + MV.cgd5 / 100)))}`, { c: half(OWN.med * (1 + MV.cgd5 / 100)) }),
      row('One multiple for the whole company', `Own median ${x1(OWNCO.med)} on all EBITDA; ${x1(half(OWNCO.med * k))}`, { all: half(OWNCO.med * k) }),
      row('City gas at BOB Capital Markets\' multiple', '7.5x', { c: 7.5 }), row('City gas at MOSL\'s and PL\'s multiple', '10x', { c: 10 }),
      row('Trading at PL\'s multiple', '4.0x', { t: 4 }), row('Trading at BOB Capital Markets\' multiple', '7.0x', { t: 7 }),
      row('Stakes at full book value', '+₹432 cr', { invX: 1 }), row('Stakes worth nothing', `−₹${n0(INV.book * 0.8)} cr`, { invX: 0 }),
      row('Cash valued at 25% less (poor use of it)', `−₹${n0(cash27 * 0.25)} cr`, { dCash: -0.25 * cash27 }),
      row('Tax refund and old losses counted', '+₹900 cr and +₹478 cr', { dCash: 1378 }),
      row('Tax demands and Vedanta claim lost in full', '−₹2,889 cr', { dCash: -2889 }),
      row('City gas margin ₹0.5 per scm lower', `−₹${n0(0.5 * 36.5 * (X.CB.vol[1] + X.CB.vol[2]) / 2)} cr of EBITDA`, { dCgd: -0.5 * 36.5 * (X.CB.vol[1] + X.CB.vol[2]) / 2 }),
      row('Morbi 1 mmscmd lower', `−₹${n0(36.5 * 5.6)} cr of EBITDA`, { dCgd: -36.5 * 5.6 }),
      row('Trading EBITDA ₹200 cr lower', '−₹200 cr', { dTrd: -200 }),
    ], source: `GAM Research. Values rounded to ₹5. Ratings in bold differ from ours. The rating is BUY from +15%, HOLD below that. Old history to the scheme's announcement (30-Aug-2024): ${x1(OWN21A.med)}.` } },
    { callout: `**So what:** this is a BUY by a small margin. The target is ${n1(X.V.upside)}% above the price and the line is 15%. Several modest changes make it a HOLD: trading at 4x, city gas margin ₹0.5 lower, or a discount on the cash. The old history points far higher.` },
    { h: 'Cross-checks' },
    { exhibit: { type: 'table', title: 'Target and cross-checks', head: ['Method', 'Role', 'Basis', 'Base (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts**', '**Target**', `Sep-28E EBITDA ₹${n0(X.ebSep)} cr`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Check only', `${x1(PEMULT.base)} × EPS ₹${n1(epsSep)}. Own median since 2-Jul-2026 ${x1(PEOWN.med)}, sector ${pc1(MV.peW)}`, '{{dcf.blend.methods.1.value|num}}', pc(mvl('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Check only', 'Cost of equity {{dcf.ke|n1}}%, growth 5% for ever', '{{dcf.blend.methods.2.value|num}}', pc(mvl('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    ], source: 'GAM Research. The P/E check is lower because it values cash at the 5% it earns after tax. The DCF is higher because it assumes steady growth from FY28E.' } },
    { exhibit: { type: 'table', title: 'DCF value (₹): cost of capital down the side, long-run growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research. Rounded to ₹10.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Case', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', '{{as.scenarios.bull.narrative}}'], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Morbi ~2.2 mmscmd, CNG +9-10% a year, ₹5.6 per scm, trading about ₹1,150-1,200 cr.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', '{{as.scenarios.bear.narrative}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Gas peers', head: ['Company', 'EV/EBITDA (x)', 'Median since 2-Jul-26', 'Move', 'Five-year median', 'Move', 'P/E (x)'], rows: USED.map(s => [shortName(s), n1(P[s].evEbitda), n1(EVMEDW[s]), pc1(evW[s]), n1(EVMED5[s]), pc1(ev5[s]), n1(P[s].pe)]).concat([{ hl: true, cells: ['**Median move**', '', '', `**${pc1(MV.w)}**`, '', `**${pc1(MV.y5)}**`, ''] }]), source: 'Screener.in (trailing, at 30-Sep-2026 closes). Left out: Gujarat Energy itself; GSPL (merged into it, no price); GSPL Transmission (first traded on 30-Sep-2026, no history).' } },
  ],
};

module.exports = { street, valuation };
