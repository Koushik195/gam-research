// KPITTECH report, part 4: street view and valuation (street table, derivation with the five-year factor table and the
// regime-break check, forward P/E since Apr-2021, cross-checks, sensitivities). Scenarios, DCF and peers in part4a; risks in
// part4b.
const X = require('./KPITTECH.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HR, HBRK, HL6, HEV, HEVB, PRE, MID, byFy, F5, FBRK, FERD, OWN, TECHM, MULT, SENSV, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26ADJ, EPS26, chart, streetMult, streetAtOurs, ratingFor } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + F5.pe / 100, kev = 1 + F5.ev / 100, kb = 1 + FBRK.pe / 100;
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const gNeed = solveG(peMult), impliedG = solveG(price / epsSep28);
const fy = byFy.filter(r => r[0] >= 'FY22');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy or Add, ${nHold} Hold or Neutral, ${nSell} Reduce or Underweight; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}; the disclosed method is P/E on FY28E (20-22x)`,
  blocks: [
    { p: `Between the 1-Jul-2026 business update and 30-Sep-2026 we count ${ST.length} broker views: ${nBuy} Buy or Add, ${nHold} Hold or Neutral and ${nSell} Reduce or Underweight. Targets run from ₹${n0(tps[0])} (JPMorgan) to ₹${n0(tps.at(-1))} (Choice), median ₹${n0(medTp)}, average ₹${n0(avgTp)}. Two notes were read in full (Motilal Oswal, Choice), one through a summary (ICICI Securities) and five through press reports. Every broker with a known earlier target cut it on 1-Jul (JM Financial ₹860 → ₹620, Equirus ₹990 → ₹715, JPMorgan ₹700 → ₹550) and three downgraded the rating that day; MOSL cut its multiple from 25x to 22x on 29-Jul. **Method:** all four brokers that disclose one use **P/E on FY28E**, at 20-22x. Their FY28E EPS sits at ₹31-37 (median ₹${n1(X.stEps('FY28E'))}), above our ₹${n1(eps[1])}: we assume a slower recovery in Europe and a lower margin. **The gap with us is the multiple, not the earnings:** we apply ${peMult}x because the rule measures KPIT against its own history and the sector's move, and the street has moved its multiple down with the price.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(c => [c.what, c.who]).map(r => r.map(rup)), source: 'Broker notes, company calls and press to 30-Sep-2026; GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ...FERD.rows.filter(r => r.s !== 'LTTS').map(r => [`${shortName(r.s)} (ER&D, sensitivity${r.s === 'TATATECH' ? '; since 1-Jun-2024' : ''})`, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  ['ER&D factor: Tata Elxsi, Cyient, LTTS, Tata Technologies (sensitivity)', '', '', pc1(FERD.pe), '', '', pc1(FERD.ev)],
  [`Tech Mahindra (excluded: FY24 trough)`, n1(TECHM.cur), n1(TECHM.med), pc1(TECHM.move), '', '', ''],
  [`KPIT itself (not used)`, n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: 'Screener.in P/E and EV/EBITDA history (weekly, from 1-Oct-2021); current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our recomputation matches the sector-factor.js run exactly: -31.30% P/E and -34.60% EV/EBITDA for the nine names.' } };
const breakTable = { exhibit: { type: 'table', title: 'Post-break window: the nine peers\' P/E move against their own median since 1-Feb-2026 (sensitivity)', head: ['Peer', 'P/E now', 'Median since 1-Feb-26', 'Move'], rows: [
  ...FBRK.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move)]),
  { hl: true, cells: ['**Same-window factor (median)**', '', '', `**${pc1(FBRK.pe)}**`] },
  [`KPIT forward P/E since 1-Feb-2026 (${HBRK.n} points)`, '', `${n1(HBRK.med)}x`, `→ ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SENSV[3].m}x`],
], source: 'Screener.in; asof-peers; GAM Research (KPITTECH.mult.js). EV/EBITDA same-window factor ' + pc1(FBRK.ev) + '.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; every row but two says ${rating}, but the base rests on a history built in the SDV boom`,
  blocks: [
    ...streetBlocks('KPITTECH', {
      rating,
      streetIntro: 'Every broker that discloses a method values KPIT on **P/E on FY28E**. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${/PDF/.test(s.verified || '') ? '' : ' *'}`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on === 'FY28E' ? 'FY28E' : s.on || '–', rup(s.note || '')]),
      ourThesis: 'Same method, lower earnings than the street, a higher multiple: the rule credits back the part of KPIT\'s de-rating that the IT sector did not share',
      streetSource: D.street.sources + ' * = summary or press report, not verified against the note; n.d. = not disclosed in what we could read.',
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the IT sector has moved against its own five-year median. KPIT is outside the nine-name IT set, so the factor is the full set\'s median. No growth premium and no blend with the stock\'s own move. The history begins as the SDV re-rating started and ends after a collapse, so the post-break window is shown as a flagged sensitivity (1-Dec decision).',
      derivation: [
        ['1. Trough check', `On EPS before one-offs: ${TROUGH_ROWS.map(t => `${t.y} ₹${n1(t.eps)} = ${Math.round(t.ratio * 100)}% of the prior three-year peak`).join('; ')}. The rule needs a loss or below 50%: FY27E (₹${n1(eps[0])}, a 14% fall on FY26) is the closest call at ${Math.round(TROUGH_ROWS[3].ratio * 100)}% and does not bite; it would need EPS under ₹${n1(TROUGH_ROWS[3].peak / 2)}. On reported EPS (FY25 ₹30.63 peak) it is ${Math.round(eps[0] / 30.63 * 100)}%. The turnaround rule (loss or near-zero EPS) does not apply`, 'No trough years; full window used'],
        ['2. Its own history (base)', `Every fifth weekly close from 1-Apr-2021 ÷ next full year's EPS (FY25 ₹${n1(X.FY25.epsPreExc)} and FY26 ₹${n1(EPS26ADJ)} before one-offs; ₹30.63 and ₹${n1(EPS26)} reported; FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year the point is dated: ${fy.map(([y, m, n]) => `${y} ${n1(m)}x (${n})`).join(', ')}. Reported EPS: ${n1(HR.med)}x. Note: FY26 points divide prices set on hopes of ₹35-40 FY27 EPS by our ₹${n1(eps[0])}, so they look dearer than they felt at the time`, `${n1(HB.med)}x`],
        ['3. Regime break? Yes (FLAG)', `Forward P/E was ${n1(PRE.med)}x (median) in FY20-FY21, ${n1(MID.med)}x from Apr-2021 to Jan-2026, ${n1(HBRK.med)}x since 1-Feb-2026 (after the Q3FY26 miss and the AI sell-off) and ${n1(HL6.med)}x in the last six months. The window opens as the SDV re-rating began (${n1(chart[0][1])}x on ${shortDate(chart[0][0])}) and ${Math.round(MID.n / HB.n * 100)}% of its points sit before the break. Per the 1-Dec decision we publish on the rule as written and show the post-break window with its own factor`, `Post-break: ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SENSV[3].m}x (₹${n0(SENSV[3].v)}, ${pc1(SENSV[3].up)}, ${ratingFor(SENSV[3].up)})`],
        ['4. Sector factor, five years', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.rows.map(fr).join(', ')}: median ${pc1(F5.pe)}. KPIT's own move was ${pc1(OWN.move)}: it de-rated ${n1(F5.pe - OWN.move)} pts more than the sector`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Sensitivities (not the base)', SENSV.slice(1).map(s => `${s.k}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${ratingFor(s.up)})`).join('; '), `${SENSV.slice(1).filter(s => ratingFor(s.up) === rating).length} of ${SENSV.length - 1} rows give the same ${rating}; KPIT\'s own move and the pre-boom history do not`],
        ['6. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)} (a fall in FY27E, then recovery). A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(roeFwd)}% ROE: ${n1(justified(7))}x for 7%, ${n1(justified(9))}x for 9%, ${n1(justified(10))}x for 10% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth: possible for an ER&D firm that grew 18-45% a year in FY22-25, but not shown since`],
        ['7. The street and the price', `The street's ${streetMult}x FY28E on our EPS gives ₹${n0(streetAtOurs)}. At ₹${n0(price)} the stock trades at ${n1(price / epsSep28)}x our Sep-28E and ${n1(price / eps[1])}x FY28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever`, `Our ${peMult}x is ~${n1(peMult / (price / epsSep28))}x the market's multiple`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS before the FY26 exceptional item; broker notes; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr, after FX and Qorix losses) plus net treasury gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is its ${n1(HEV.med)}x median forward EV/EBITDA since Apr-2021 × ${kev.toFixed(3)} (the peers' five-year EV/EBITDA move, ${pc1(F5.ev)}); it shares the regime-break problem (post-break median ${n1(HEVB.med)}x). The DCF (₹${n0(mv('dcf').value)}, Ke ${n1(V.ke)}%, terminal growth ${V.terminalGrowth}%) sits between the street and the rule: it needs only our forecasts and a ~19.5% margin fade. Both cross-checks are above the price; neither is blended into the target.`,
    }),
    factorTable,
    breakTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Apr-2021: ${n1(HB.med)}x median; ${n1(chart.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x; FY25-26 before one-offs)', x: chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: HBRK.med, text: `Median since Feb-2026: ${n1(HBRK.med)}x`, color: '#7a7a7a' }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (house points: every fifth week); FY22-26 actual EPS (FY25-26 before one-offs), FY27E-28E GAM.' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k, `${n1(s.med)}x`, pc1(s.f), `${s.m}x`, n0(s.v), pc1(s.up), ratingFor(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([['EV/EBITDA, five years (cross-check)', `${n1(HEV.med)}x`, pc1(F5.ev), `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100), ratingFor((mv('ev').value / price - 1) * 100)], [`The street's ${streetMult}x on our FY28E EPS (not the rule)`, '–', '–', `${streetMult}x FY28E`, n0(streetAtOurs), pc1((streetAtOurs / price - 1) * 100), ratingFor((streetAtOurs / price - 1) * 100)]]), source: 'GAM Research (KPITTECH.mult.js); values rounded to Rs10' } },
    ...require('./KPITTECH.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./KPITTECH.part4b') };
