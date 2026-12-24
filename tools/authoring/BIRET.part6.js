// Brookfield India REIT report, part B-6: valuation (P/DPU primary; P/NAV and dividend-discount cross-checks).
const X = require('./BIRET.ctx');
const { C, R, V, SC, n0, n1, n2, price, DPU, sep28, mult, raw, val, sens, r05, bullDpu, bearDpu, pnavMed, pnavNow, navPF, navVal, DDM, ddmGrid, ke, gT, g30, g31, fwdYield, buyBelow, sellAbove, beMult, buyMult, ruleText, rating, up, pct } = X;
const own = R.own, pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const NM = { EMBASSY: 'Embassy Office Parks', MINDSPACE: 'Mindspace Business Parks', NXST: 'Nexus Select Trust (malls)' };
const SENS = [
  sens('Base: own median × REIT-set move (3 REITs)', mult.base, sep28, `${n2(own.median)}x × (1 ${pc(R.move)})`),
  sens('Office pair only (Embassy, Mindspace)', r05(own.median * (1 + R.moveOffice / 100)), sep28, `move ${pc(R.moveOffice)}`),
  sens('All three peers on a common window from Nov-2024', r05(own.median * (1 + R.moveSameWin / 100)), sep28, `move ${pc(R.moveSameWin)}`),
  sens('Every weekly point instead of every fifth', r05(own.weekly.median * (1 + R.move / 100)), sep28, `median ${n2(own.weekly.median)}x`),
  sens('Own median since Apr-2023 only', r05(R.post23.median * (1 + R.move / 100)), sep28, `median ${n2(R.post23.median)}x`),
  sens('No sector move', r05(own.median), sep28, `${n2(own.median)}x`),
  sens('Street DPU (consensus FY28E ₹25.4, BOBCAPS FY29E ₹27.2)', mult.base, bullDpu, `Sep-28E DPU ₹${n2(bullDpu)}`),
  sens('BOBCAPS\' multiple', 15.4, sep28, '15.4x forward DPU (12-Aug-2026)'),
];
const ser = own.series.filter((_, i, a) => i % 5 === 0 || i === a.length - 1);
const ddmV = Math.round(DDM.value), navV = Math.round(navVal), vs = v => pc((v / V.tp - 1) * 100);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Target {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${n1(mult.base)}x Sep-28E DPU of ₹${n2(sep28)}, a ${n1(100 / mult.base)}% distribution yield: HOLD`,
  blocks: [
    { h: 'Method: price the distribution, at a multiple derived the house way' },
    { p: `A REIT must pay out at least 90% of its distributable cash, so investors price it on what it pays: the distribution yield (DPU ÷ price), or its inverse, the price-to-DPU multiple (P/DPU). This is how the street values BIRET (BOBCAPS: 15.4x forward DPU). **Our engine has no REIT layout, so we use it with a custom method and say so:** the value is computed in our research file (BIRET.ctx.js, BIRET.mult.js) as Sep-28E DPU × the multiple × the 82.99 crore units in issue, and entered in the model as a single "sum of the parts" line (assumptions.valuation), so the engine's target, scenarios and Excel model carry it. The engine's DCF, P/E and blend are not used. The multiple follows the house P/E rule translated to distributions: (1) the median of BIRET's own **one-year-forward P/DPU** (price ÷ the next full fiscal year's DPU: actual to FY26, our ₹${n2(DPU[0])} for FY27E and ₹${n2(DPU[1])} for FY28E) from 1-Apr-2021 to 30-Sep-2026, on every fifth weekly close; (2) times the move of the other listed REITs' trailing P/DPU on 30-Sep-2026 against their own medians since 30-Sep-2021; (3) rounded to the nearest half-turn. No DPU year fell below half the peak of the previous three years, so no trough year is excluded.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple', head: ['Step', 'Evidence', 'Result'], wide: [1], rows: [
      ['Own forward P/DPU, Apr-2021 to Sep-2026', `${own.points} points (every fifth weekly close); range ${n1(own.min)}x-${n1(own.max)}x; today ${n2(own.current)}x`, `Median **${n2(own.median)}x** (yield ${n2(100 / own.median)}%)`],
      ...R.peers.map(p => [`${NM[p.sym]}: trailing P/DPU on 30-Sep-2026 vs median since ${X.qlab(p.from)}`, `${n2(p.current)}x vs ${n2(p.median)}x (yield ${n2(p.currentYield)}% vs ${n2(p.medianYield)}%)`, pc(p.move)]),
      ['REIT-set move (median of three)', 'Office REITs alone are two names, so under the thin-peer rule we add the only other REIT with a usable history (Nexus Select, from 15-Nov-2024). Knowledge Realty (Aug-2025) and Bagmane (2026) are too new', `**${pc(R.move)}**`],
      ['Own median × move', `${n2(own.median)} × ${(1 + R.move / 100).toFixed(3)}`, `${n2(raw)}x → **${n1(mult.base)}x** (yield ${n2(100 / mult.base)}%)`],
      ['× Sep-28E DPU (½ FY28E + ½ FY29E)', `₹${n2(DPU[1])} and ₹${n2(DPU[2])}`, `₹${n2(sep28)} → ₹${n2(val.base)} → **{{dcf.tp|inr}}** (rounded to ₹5)`],
      ['Memo: BIRET\'s own trailing P/DPU', `${n2(R.self.current)}x vs ${n2(R.self.median)}x median since Sep-2021`, `${pc(R.self.move)}`],
      ['Memo: today\'s forward yield', `₹${n2(DPU[1])} FY28E ÷ ₹${n2(price)}`, `${n2(fwdYield)}%`],
    ], source: 'Screener.in weekly prices (BSE close for 30-Sep-2026); REIT distribution histories (data/raw/BIRET/research/reit-dpu.json); GAM Research (BIRET.mult.js)' } },
    { exhibit: { type: 'line', title: `Forward P/DPU: median ${n1(own.median)}x since 2021, ${n1(own.current)}x on 30-Sep-2026; our ${n1(mult.base)}x is close to both`, unit: 'Price ÷ next full-year DPU (x)', x: ser.map(x => x[0]), series: [{ name: 'Forward P/DPU', values: ser.map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(own.median * 10) / 10, text: `Median ${n1(own.median)}x` }, { v: mult.base, text: `Target ${n1(mult.base)}x`, color: '#cf8f1f' }, { v: mult.bull, text: `Bull ${n1(mult.bull)}x` }, { v: mult.bear, text: `Bear ${n1(mult.bear)}x` }], source: 'Screener.in prices; company DPU; GAM estimates FY27-28E' } },
    { callout: `**A thin set, flagged.** The office REITs moved apart: Mindspace re-rated (${pc(R.peers[1].move)}), Embassy did not (${pc(R.peers[0].move)}). With only the office pair the move is ${pc(R.moveOffice)}, the multiple still rounds to ${n1(SENS[1].m)}x and the target is unchanged.` },
    { h: 'Cross-checks (not weighted)' },
    { exhibit: { type: 'table', title: 'Target and cross-checks (₹ per unit)', head: ['Method', 'Role', 'Basis', 'Multiple / rate', 'Value', 'vs target'], wide: [2], rows: [
      ['**Price / DPU**', '**Target**', `Sep-28E DPU ₹${n2(sep28)}`, `${n1(mult.base)}x`, '**{{dcf.tp|num}}**', '–'],
      ['Price / NAV', 'Cross-check', `Pro-forma NAV after the QIP ₹${navPF} (Mar-26 NAV ₹${C.nav.mar26Rounded})`, `${n2(pnavMed)}x (own median since 2021; today ${n2(pnavNow)}x on ₹${C.nav.mar26Rounded})`, n0(navV), vs(navV)],
      ['Dividend discount (DPU)', 'Cross-check', `FY28E-FY29E DPU, then +${g30}% (FY30E), +${g31}% (FY31E), ${gT}% after`, `Cost of equity ${n1(ke)}% (6.5% + 0.9 × 6%)`, n0(ddmV), vs(ddmV)],
      ['Street median (2 brokers)', 'Reference', 'BOBCAPS ₹402, Jefferies ₹392', '–', n0(X.stMed), vs(X.stMed)],
    ], source: 'GAM Research; Q4FY26 presentation page 36 and call (NAV)' } },
    { exhibit: { type: 'table', title: 'Dividend-discount value for each cost of equity and long-run growth (₹)', head: ['Cost of equity ↓ / growth →', '3%', '4%', '5%'], rows: [10.9, 11.9, 12.9].map((k, i) => [`${n1(k)}%`, ...ddmGrid[i].map(n0)]), source: 'GAM Research' } },
    { p: `The cross-checks bracket the target. BIRET has traded below the valuer's NAV most of the time since 2021 (median ${n2(pnavMed)}x), so NAV at that discount gives ₹${n0(navV)}, below the price. The dividend-discount value (₹${n0(ddmV)}) is close to our target; it is very sensitive to the long-run growth rate. The street's ₹${n0(X.stMed)} rests on a higher multiple (15.4x at BOBCAPS) and the BKC acquisition.` },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the derivation', head: ['Case', 'Basis', 'Multiple', 'Target (₹)', 'Upside', 'Rating'], wide: [0], rows: SENS.map((r, i) => [i === 0 ? `**${r.name}**` : r.name, r.why, `${n1(r.m)}x`, n0(r.t), pc(r.up), r.rating]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Target for each multiple and Sep-28E DPU (₹)', head: ['Multiple ↓ / Sep-28E DPU →', ...[-1.5, -0.75, 0, 0.75, 1.5].map(d => `₹${n2(sep28 + d)}`)], rows: [13, 13.5, 14, 14.5, 15].map(m => [`${n1(m)}x (yield ${n1(100 / m)}%)`, ...[-1.5, -0.75, 0, 0.75, 1.5].map(d => n0(Math.round((sep28 + d) * m / 5) * 5))]), source: 'GAM Research' } },
    { h: 'Scenarios and rating' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Sep-28E DPU (₹)', 'Multiple', 'Distribution yield', 'Value (₹)', 'Upside'], rows: [
      ['Bull', n2(bullDpu), `${n1(mult.bull)}x (own 75th percentile ${n2(pct(0.75))}x)`, `${n1(100 / mult.bull)}%`, '{{scen.bull.tp|num}}', pc(up(SC.bull.tp))],
      { hl: true, cells: ['**Base**', `**${n2(sep28)}**`, `**${n1(mult.base)}x**`, `**${n1(100 / mult.base)}%**`, '**{{dcf.tp|num}}**', `**${pc(up(V.tp))}**`] },
      ['Bear', n2(bearDpu), `${n1(mult.bear)}x (own 25th percentile ${n2(pct(0.25))}x)`, `${n1(100 / mult.bear)}%`, '{{scen.bear.tp|num}}', pc(up(SC.bear.tp))],
    ], source: 'GAM Research' } },
    { bullets: [
      ruleText,
      `At our {{dcf.tp|inr}} target the units would be a BUY below ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}. At today's price the rating would turn SELL below ${n2(beMult)}x Sep-28E DPU and BUY above ${n2(buyMult)}x.`,
      `Bull {{scen.bull.tp|inr}}: ${SC.bull.narrative}`,
      `Bear {{scen.bear.tp|inr}}: ${SC.bear.narrative}`,
    ] },
    { callout: `**The honest summary of the valuation:** at ₹${n2(price)} the units trade at ${n2(own.current)}x forward DPU, almost exactly their own median, and yield ${n2(fwdYield)}% on FY28E. Our ${rating} says the price is fair, not cheap: the expected return is the ~7% yield plus the ${n0(up(V.tp))}% price upside, which comes from DPU growth rather than re-rating (our ${n1(mult.base)}x is close to today's ${n1(own.current)}x). Of the ${SENS.length} sensitivity rows, ${SENS.filter(r => r.rating !== rating).length === 1 ? 'only one, BOBCAPS\' 15.4x multiple, changes' : `${SENS.filter(r => r.rating !== rating).length} change`} the rating.` },
  ],
};

module.exports = { valuation, SENS };
