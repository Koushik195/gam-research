// Oil India report, part B-6: valuation (street method, SOTP, core multiple, sector move, NRL on P/B, holding discount,
// Mozambique and unlisted parts, cross-checks, scenarios, sensitivity, peers).
const X = require('./OIL.ctx');
const { F, AS, C, n0, n1, price, sh, ps, med, half, r05, mv, CM, DISC, SOTP, coreSep, coreSepEps, implAll, implMed, implMedAll, implMedRecent, CMrecent, implSepNow, implNow,
  sectorDr, k, subDr, USED, EXCL, PEER_SYMS, P, MED5, derate, shortName, listedMv, NRLV, NRLPB, nrlBookSep27, NSTAKE, MOZV, MOZPS, UNL, FM, PEM, fmP25, fmP75, ASOF_TXT, nrl, troughCore } = X;
const { ratingFor } = require('../../src/ratings');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const VP = AS.valuation.parts, sepCore = coreSep('base');
const partRows = VP.map((p, i) => [`**${p.name}**`, `{{dcf.sotp.parts.${i}.value|num}}`, `{{dcf.sotp.parts.${i}.perShare|num}}`, p.metricLabel]);
const tpOf = (m, o = {}) => { const d = o.d ?? DISC.base, nv = o.nrl ?? NRLV.base; return Math.round((m * sepCore + listedMv * (1 - d / 100) + nv + MOZV.base + UNL) / F.shares / 5) * 5; };
const rowM = (lab, m, note, o) => { const tp = tpOf(m, o), up = (tp / price - 1) * 100; return [lab, `${m}x`, n0(tp), pctv(up), ratingFor(up), note]; };
const IQ = implAll.filter((_, i) => i % 2 === 0);
const peerMedPe = med(USED.map(s => P[s].pe));
const nrlSepEbitda = (nrl[1].ebitda + nrl[2].ebitda) / 2, NRL_ND = 21000; // our assumption: ~Rs19,000 cr today plus the polypropylene unit
const nrlEv = m => Math.max(0, (m * nrlSepEbitda - NRL_ND) * NSTAKE * (1 - DISC.base / 100));
const NW = C.fiveYear.netWorthCr, roe = i => A5[i] / ((NW[i] + NW[i - 1]) / 2) * 100, A5 = [3887, 6810, 5552, 6114, 4455];
const usdCore = (X.build[1].crude * (1 - AS.build.cessPct[1] / 100 - AS.build.royaltyPct[1] / 100 * 1.18) / AS.build.realUsd[1] + X.build[2].crude * (1 - AS.build.cessPct[2] / 100 - AS.build.royaltyPct[2] / 100 * 1.18) / AS.build.realUsd[2]) / 2 * (1 - X.T);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the core at ${CM.base}x, NRL at ${NRLPB.base}x book, Indian Oil at market less ${DISC.base}%, gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values Oil India' },
    { p: 'The street values Oil India as a **sum of the parts (SOTP)**: standalone earnings on a P/E of 6.5-10x (MOSL 6.5x Dec-27E, HSIE 6.5x Sep-27E core EPS after dividends, PL 10x FY28E), plus NRL (MOSL 5.5x and PL 6x FY28 EV/EBITDA less net debt; HSIE ₹86 a share; Emkay DCF), Indian Oil at market less 20-30%, and Mozambique (BOB at cost, MOSL 0.5x). BOB applies 6.5x to consolidated EPS; Emkay\'s DCFs imply ~9x consolidated EPS. We use the same structure, capitalise **core** profit (before the dividends the holdings pay, which would otherwise be counted twice, and before one-offs), and **derive** each multiple.' },
    { h: 'Our sum of the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [
      ...partRows,
      { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.sotp.equity|num}}**', '**{{dcf.tp|num}}**', 'vs price ₹{{P.last|num}}: {{dcf.upside|chg}}'] },
    ], source: 'GAM Research; NSE close on 30-Sep-2026; Oil India AR FY26 note 6 and AOC-1' } },
    { p: 'We add no separate net debt: interest on the Mozambique loan and income on cash and bonds are inside core profit, and the loan funds the Mozambique stake we value separately (BOB and MOSL do the same).' },
    { h: `The core multiple: ${CM.base}x Sep-28E core profit` },
    { p: `Our house method for a holding-rich producer (used for ONGC) is to deduct the holdings, valued as we value them now, from each week's market value and divide the rest by next year's core profit. **For Oil India it does not work.** Until 2024 the market gave the holdings little value: deducting NRL at the refiners' five-year median P/B, Indian Oil at 80%, Mozambique at 77% of cost and the rest at cost leaves almost nothing, or less than nothing, for the oil business in FY22-FY24 (median since Apr-2021 ${n1(implMedAll)}x; ${n1(implMed)}x after leaving out FY25, when forward core profit, FY26, was a trough year under the rule). A multiple near zero is a statement about how the market priced the holdings then, not about the oil business. So we derive the core multiple from Oil India's own one-year-forward P/E on standalone EPS (the house default, from forwardMedian), and show the look-through as a check.` },
    { exhibit: { type: 'table', title: 'Deriving the core multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `One-year-forward P/E on standalone EPS, weekly from Apr-2021 to ${ASOF_TXT}: median **${n1(FM.median)}x** (25th-75th percentile ${n1(fmP25)}-${n1(fmP75)}x); no trough years under the rule (forward EPS never below half the prior three-year high)`, `${n1(FM.median)}x`],
      ['2. Sector move', `Oil-and-gas peers traded a median **${pctv(sectorDr)}** (${n1(sectorDr)}%) against their five-year median P/E on ${ASOF_TXT} (${USED.length} names, ONGC in, Oil India out; HPCL excluded as distorted; upstream ${pctv(subDr.upstream)}, OMCs ${pctv(subDr.omc)}, gas ${pctv(subDr.gas)})`, `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x → **${CM.base}x**`],
      ['3. Growth vs the street', `Core profit falls ~${Math.round((1 - X.CP.base[1].core / X.CP.base[0].core) * 100)}% from the FY27E peak as crude normalises, then grows ~${Math.round((X.CP.base[2].core / X.CP.base[1].core - 1) * 100)}% on gas volumes. The street\'s 6.5x (MOSL, HSIE) matches; PL\'s 10x assumes higher crude`, 'No uplift; street multiples shown as sensitivity'],
      ['4. Peers today', `The same peers trade at a median ${n1(peerMedPe)}x trailing earnings; ONGC ${n1(P.ONGC.pe)}x (standalone), Coal India ${n1(P.COALINDIA.pe)}x. Oil India's own trailing P/E (incl. the holdings) was ${n1(P.OIL.pe)}x vs a five-year median of ${n1(MED5.OIL)}x`, 'Oil India already trades above its own history'],
      ['5. Returns', `Standalone return on net worth ${n1(roe(4))}% (FY26), ${n1(roe(3))}% (FY25), ${n1(roe(1))}% (FY23), around a 12.5% cost of equity`, 'No case for a premium'],
      ['6. Look-through check', `Market value less the holdings ÷ forward core profit: ${n1(implNow.pe)}x on ${ASOF_TXT} (${n1(implSepNow)}x on our Sep-28E); median since Apr-2025, when the market began to price NRL and Mozambique, ${n1(implMedRecent)}x`, `Below our ${CM.base}x over the last 18 months, at it today (sensitivity row: ${CMrecent}x)`],
      ['**Result**', `**${CM.base}x** Sep-28E core profit of ₹${n0(sepCore)} cr (₹${n1(coreSepEps('base'))} a share)`, `Bull ${CM.bull}x (75th percentile × sector), bear ${CM.bear}x (25th percentile × sector)`],
    ], source: 'Screener.in weekly prices and EPS (standalone), Oil India AR, GAM Research; peers\' P/E at the 30-Sep-2026 close' } },
    { pair: [
      { type: 'line', title: `Why the look-through fails: market value less the holdings ÷ core profit, since Apr-2021`, unit: 'x', x: IQ.map(r => r.d), series: [{ name: 'Look-through core P/E', values: IQ.map(r => Math.round(r.pe * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: CM.base, text: `Our multiple ${CM.base}x`, color: '#cf8f1f' }], source: `GAM Research; holdings valued as in our SOTP at each date; FY25 points (forward year FY26: ${troughCore.join(', ')} trough) included here` },
      { type: 'hbar', title: `Oil-and-gas peers vs their five-year median P/E: median ${pctv(sectorDr)}`, unit: `Trailing P/E on ${ASOF_TXT} vs five-year median (%)`, x: PEER_SYMS.map(s => shortName(s) + (EXCL.includes(s) ? ' (excluded)' : '')), series: [{ name: 'vs median', values: PEER_SYMS.map(s => (EXCL.includes(s) ? 0 : Math.round(derate[s] * 10) / 10)), fmt: 'pct' }], labels: 'all', source: 'Screener.in P/E history; GAM Research (HPCL +792%, shown as 0)' },
    ] },
    { exhibit: { type: 'table', title: 'The multiple and NRL decide the call: target under other choices', head: ['Basis', 'Core multiple', 'Target (₹)', 'vs price', 'Rating under the rule', 'Note'], wide: [5], rows: [
      rowM('**Own forward P/E × sector move (base)**', CM.base, 'House default (forwardMedian)'),
      rowM('Look-through median since Apr-2025 × sector move', CMrecent, 'After the market began to price the holdings'),
      rowM('MOSL / HSIE / BOB multiple', 6.5, 'Same as our base'),
      rowM('PL multiple', 10, 'On US$75-85 Brent'),
      rowM(`NRL at MOSL's 5.5x Sep-28E EV/EBITDA less ₹${n0(NRL_ND)} cr net debt`, CM.base, 'Street NRL method on our NRL earnings', { nrl: nrlEv(5.5) }),
      rowM('NRL at 3.5x EV/EBITDA (our Indian Oil refining multiple)', CM.base, 'NRL equity ~nil at Sep-28E', { nrl: nrlEv(3.5) }),
      rowM('NRL at 1.0x book', CM.base, 'Invested-capital view', { nrl: nrlBookSep27 * NSTAKE * (1 - DISC.base / 100) }),
    ], source: `GAM Research; other parts at base. ${X.ruleText}` } },
    { p: `**Reading the table.** The target is most sensitive to two choices: the core multiple (each half-turn ≈ ₹${n1(0.5 * sepCore / sh)} a share) and how NRL is valued. At the street's EV/EBITDA on our NRL earnings, NRL is worth less than on book, because its ~₹${n0(NRL_ND)} cr of debt arrives before the 9 MMTPA earnings do; the street's higher NRL values (MOSL ₹118, Emkay ₹169) rest on GRMs of US$23-37/bbl that we do not assume beyond FY27.` },
    { h: 'The holding discount, Mozambique and the unlisted parts' },
    { exhibit: { type: 'table', title: 'Holding discount on Indian Oil and NRL', head: ['Discount', 'Indian Oil after discount (₹/share)', 'NRL after discount (₹/share)', 'Target (₹)'], rows: [0, 20, 25, 30].map(d => { const nv = nrlBookSep27 * NSTAKE * NRLPB.base * (1 - d / 100); return [`${d}%${d === DISC.base ? ' (ours, house rule; BOB)' : d === 25 ? ' (MOSL, PL, HSIE)' : d === 30 ? ' (Emkay)' : ''}`, n0(listedMv * (1 - d / 100) / sh), n0(nv / sh), n0(tpOf(CM.base, { d, nrl: nv }))]; }), source: 'GAM Research; other parts at base' } },
    { p: `Mozambique: base ₹${MOZPS.base} a share (₹${n0(MOZV.base)} cr), between BOB (at cost, ₹${MOZPS.bull}) and MOSL (0.5x the equity invested, ₹${MOZPS.bear}); bull BOB, bear MOSL. Russia (Oil India International) and the North-East JVs at cost (₹${n0(UNL)} cr); Russia has paid ~US$1 bn of dividends since 2016, but sanctions make its value uncertain.` },
    { h: 'Cross-checks (shown, not used in the target)' },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts**', '**Target**', 'Core on Sep-28E core profit; NRL on P/B; Indian Oil at market less discount; Mozambique; unlisted at cost', `${CM.base}x; NRL ${NRLPB.base}x; discount ${DISC.base}%`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E on standalone EPS', 'Cross-check', `Sep-28E EPS ₹${n1(mv('pe').metric)}`, `${PEM.base}x (bull ${PEM.bull}x, bear ${PEM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF (standalone + investments at book)', 'Cross-check', 'FCFF FY28-37E, cost of equity 12.5%, terminal growth 2%', '–', '{{dcf.blend.methods.2.value|num}}', pctv(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**Why the cross-checks are lower.** The P/E cross-check (${PEM.base}x on total standalone EPS) gives ₹${n0(mv('pe').value)}: it values NRL, Indian Oil and Mozambique only through the dividends they pay Oil India (~₹${n0(AS.dividendIncome[1])} cr in FY28E), while our SOTP counts their value (₹${n0(ps(SOTP.base.nrl + listedMv * (1 - DISC.base / 100) + SOTP.base.moz + UNL))} a share). The DCF (₹${n0(mv('dcf').value)}) adds the investments only at book (NRL at cost). On ${ASOF_TXT} the market price sits between the two approaches, closer to the SOTP: the market now pays for the holdings, which it did not before 2024.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Core ${CM.bull}x; NRL ${NRLPB.bull}x book.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Realisation US$${AS.build.realUsd.join(' / ')} (FY27-29E); ${CM.base}x Sep-28E core profit; NRL ${NRLPB.base}x book; Indian Oil at the 30-Sep close less ${DISC.base}%; Mozambique ₹${MOZPS.base}; unlisted at cost.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Core ${CM.bear}x; NRL ${NRLPB.bear}x book.`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Target sensitivity (₹/share): core multiple across, Sep-28E core profit down the side', head: ['Core profit \\ multiple', '4.0x', '5.5x', '6.5x', '8.0x', '10.0x'], rows: [0.8, 0.9, 1, 1.1, 1.2].map(f => [`₹${n0(sepCore * f)} cr${f === 1 ? ' (base)' : ''}`, ...[4, 5.5, 6.5, 8, 10].map(m => n0(Math.round((m * sepCore * f + listedMv * (1 - DISC.base / 100) + NRLV.base + MOZV.base + UNL) / F.shares / 5) * 5))]), source: `GAM Research; ±10% core profit ≈ ±US$${n1(sepCore * 0.1 / usdCore)}/bbl of realisation in FY28-29E (crude only, after royalty, cess, GST and tax)` } },
    { exhibit: { type: 'table', title: 'Listed peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Five-year median P/E (x)', 'vs median', 'ROE'], rows: ['OIL', ...PEER_SYMS, 'MRPL', 'CHENNPETRO'].map(s => [shortName(s) + (s === 'OIL' ? ' (standalone)' : EXCL.includes(s) ? ' (excluded)' : s === 'ONGC' ? ' (standalone)' : ['MRPL', 'CHENNPETRO'].includes(s) ? ' (refiner; NRL P/B only)' : ''), n0(P[s].mcapCr), P[s].revenue ? n0(P[s].revenue) : '–', P[s].ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', n1(P[s].pe), n1(MED5[s]), pctv(derate[s]), P[s].roe != null ? P[s].roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (consolidated for peers except ONGC)` } },
  ],
};

module.exports = { valuation };
