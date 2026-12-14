// TATAELXSI report, part 4: street view and valuation (street table, derivation with the five-year factor table and the
// regime-break check, forward P/E since Apr-2021, cross-checks, sensitivities). Scenarios, DCF and peers in part4a; risks in
// part4b.
const X = require('./TATAELXSI.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HR, HBRK, HL6, HEV, HEVB, PRE, MID, byFy, F5, FBRK, FERD, OWN, TECHM, MULT, SENSV, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26ADJ, EPS26, chart, streetMult, streetAtOurs, ratingFor } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + F5.pe / 100, kev = 1 + F5.ev / 100, kb = 1 + FBRK.pe / 100;
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const gNeed = solveG(peMult), impliedG = solveG(price / epsSep28);
const fy = byFy.filter(r => r[0] >= 'FY22');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nSell} Sell or Reduce, ${nHold} Neutral; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}; the disclosed method is P/E on FY28E (21-23x)`,
  blocks: [
    { p: `After the Q1FY27 results (14-Jul-2026) we count ${ST.length} broker views standing on ${ASOF_TXT}: ${nSell} Sell or Reduce, ${nHold} Neutral and ${nBuy} Buy. The targets have a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)}; four come from notes we read in full (PL, ICICI Securities, Motilal Oswal, Choice) and two from a press round-up (Kotak, JPMorgan). Every broker with a known earlier target cut it around the Q1 results (by 3-24%), and three cut the multiple (PL 24x → 23x, ICICI Securities 29x → 22x, MOSL 22x → 21x). **Method:** the three brokers that disclose one all use **P/E on FY28E or one year forward**, at 21-23x; Choice's ₹3,150 is 22x its FY28E EPS. ICICI Securities sets 22x "in line with our target multiple for LTTS" and notes the stock already trades below its five-year average minus two standard deviations. The street's EPS (median ₹${n1(X.stEps('FY27E'))} FY27E, ₹${n1(X.stEps('FY28E'))} FY28E) is above ours.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(c => [c.what, c.who]).map(r => r.map(rup)), source: 'Broker notes and press to 30-Sep-2026; GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ...FERD.rows.filter(r => r.s !== 'LTTS').map(r => [`${shortName(r.s)} (ER&D, sensitivity${r.s === 'TATATECH' ? '; since 1-Jun-2024' : ''})`, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  ['ER&D factor: KPIT, Cyient, LTTS, Tata Technologies (sensitivity)', '', '', pc1(FERD.pe), '', '', pc1(FERD.ev)],
  [`Tech Mahindra (excluded: FY24 trough)`, n1(TECHM.cur), n1(TECHM.med), pc1(TECHM.move), '', '', ''],
  [`Tata Elxsi itself (not used)`, n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: 'Screener.in P/E and EV/EBITDA history (weekly, from 1-Oct-2021); current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our recomputation matches the sector-factor.js run exactly: -31.30% P/E and -34.60% EV/EBITDA for the nine names.' } };
const breakTable = { exhibit: { type: 'table', title: 'Post-break window: the nine peers\' P/E move against their own median since 1-Apr-2025 (sensitivity)', head: ['Peer', 'P/E now', 'Median since 1-Apr-25', 'Move'], rows: [
  ...FBRK.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move)]),
  { hl: true, cells: ['**Same-window factor (median)**', '', '', `**${pc1(FBRK.pe)}**`] },
  [`Tata Elxsi forward P/E since 1-Apr-2025 (${HBRK.n} points)`, '', `${n1(HBRK.med)}x`, `→ ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SENSV[2].m}x`],
], source: 'Screener.in; asof-peers; GAM Research (TATAELXSI.mult.js). EV/EBITDA same-window factor ' + pc1(FBRK.ev) + '.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the result rests on a five-year history that starts inside a re-rating`,
  blocks: [
    ...streetBlocks('TATAELXSI', {
      rating,
      streetIntro: 'Every broker that discloses a method values Tata Elxsi on **P/E on FY28E (or one year forward)**. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on === 'FY28E' ? 'FY28E' : s.on || '–', rup(s.note || '')]),
      ourThesis: 'Same method, same earnings, different multiple: the rule credits back the part of the de-rating that the IT sector did not share',
      streetSource: D.street.sources + ' * = press round-up, not verified against the note; n.d. = not disclosed in what we could read.',
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the IT sector has moved against its own five-year median. Tata Elxsi is outside the nine-name IT set, so the factor is the full set\'s median. No growth premium and no blend with the stock\'s own move. Because this history begins inside a re-rating, the post-break window is shown as a flagged sensitivity (1-Dec decision).',
      derivation: [
        ['1. Trough check', `On EPS before the FY26 one-off: ${TROUGH_ROWS.map(t => `${t.y} ₹${n1(t.eps)} = ${Math.round(t.ratio * 100)}% of the prior peak`).join('; ')}. The rule needs a loss or below 50%: none. The turnaround rule (loss or near-zero EPS) does not apply`, 'No trough years; full window used'],
        ['2. Its own history (base)', `Every fifth weekly close from 1-Apr-2021 ÷ next full year's EPS (FY26 ₹${n1(EPS26ADJ)} before the Labour Codes charge, ₹${n1(EPS26)} reported; FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year the point is dated: ${fy.map(([y, m, n]) => `${y} ${n1(m)}x (${n})`).join(', ')}. Reported EPS: ${n1(HR.med)}x`, `${n1(HB.med)}x`],
        ['3. Regime break? Yes (FLAG)', `Forward P/E was ${n1(PRE.med)}x (median) in FY17-FY21, ${n1(MID.med)}x from Apr-2021 to Mar-2025, ${n1(HBRK.med)}x since Apr-2025 and ${n1(HL6.med)}x in the last six months. The window opens just as the 2021 re-rating began (22.9x on 1-Apr-2021) and ${Math.round(MID.n / HB.n * 100)}% of its points sit in the boom years. Per the 1-Dec decision we publish on the rule as written and show the post-break window with its own factor`, `Post-break: ${n1(HBRK.med)}x × ${kb.toFixed(3)} (peers ${pc1(FBRK.pe)} since Apr-2025) = ${SENSV[2].m}x → ₹${n0(SENSV[2].v)} (${ratingFor(SENSV[2].up)})`],
        ['4. Sector factor, five years', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.rows.map(fr).join(', ')}: median ${pc1(F5.pe)}. Tata Elxsi's own move was ${pc1(OWN.move)}: it de-rated ${n1(F5.pe - OWN.move)} pts more than the sector`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Sensitivities (not the base)', SENSV.slice(1).map(s => `${s.k}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${ratingFor(s.up)})`).join('; '), `${SENSV.slice(1).filter(s => ratingFor(s.up) === rating).length} of ${SENSV.length - 1} rows give the same ${rating}; only the pre-2021 history (${SENSV.at(-1).m}x) does not`],
        ['6. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)}. A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(roeFwd)}% ROE: ${n1(justified(7))}x for 7%, ${n1(justified(9))}x for 9%, ${n1(justified(10))}x for 10% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth: a demanding ask for a firm that has not grown for two years`],
        ['7. The street and the price', `The street's ${streetMult}x FY28E on our EPS gives ₹${n0(streetAtOurs)}. At ₹${n0(price)} the stock trades at ${n1(price / epsSep28)}x our Sep-28E and ${n1(price / eps[1])}x FY28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever`, `Our ${peMult}x is ~${n1(peMult / (price / epsSep28))}x the market's multiple`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS before the FY26 exceptional item; broker notes; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net cash gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is its ${n1(HEV.med)}x median forward EV/EBITDA since Apr-2021 × ${kev.toFixed(3)} (the peers' five-year EV/EBITDA move, ${pc1(F5.ev)}); it shares the regime-break problem (post-break median ${n1(HEVB.med)}x). The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% below the target and ${Math.round((1 - mv('dcf').value / price) * 100)}% below the price: at a 12.5% cost of equity, growth fading from ~9% to 6% and margins to 23%, the cash flows do not support even today's price. The BUY therefore rests on the multiple rule, not on cash-flow value.`,
    }),
    factorTable,
    breakTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Apr-2021: ${n1(HB.med)}x median; ${n1(chart.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x; FY26 before the one-off)', x: chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: HBRK.med, text: `Median since Apr-2025: ${n1(HBRK.med)}x`, color: '#7a7a7a' }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (house points: every fifth week); FY22-26 actual EPS (FY26 before the one-off), FY27E-28E GAM.' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k, `${n1(s.med)}x`, pc1(s.f), `${s.m}x`, n0(s.v), pc1(s.up), ratingFor(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([['EV/EBITDA, five years (cross-check)', `${n1(HEV.med)}x`, pc1(F5.ev), `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100), ratingFor((mv('ev').value / price - 1) * 100)], [`The street's ${streetMult}x on our FY28E EPS (not the rule)`, '–', '–', `${streetMult}x FY28E`, n0(streetAtOurs), pc1((streetAtOurs / price - 1) * 100), ratingFor((streetAtOurs / price - 1) * 100)]]), source: 'GAM Research (TATAELXSI.mult.js); values rounded to Rs10' } },
    ...require('./TATAELXSI.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./TATAELXSI.part4b') };
