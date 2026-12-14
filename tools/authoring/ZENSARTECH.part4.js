// ZENSARTECH report, part 4: street view and valuation (street table, derivation with the five-year factor table and the
// regime-break check, forward P/E since Apr-2021, cross-checks, sensitivities). Scenarios, DCF and peers in part4a; risks in
// part4b.
const X = require('./ZENSARTECH.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HA, HBRK, HL6, HEV, HEVB, PRE, byFy, F5, FBRK, FMID, OWN, MULT, SENSV, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26ADJ, EPS26, chart, streetMult, streetAtOurs, ratingFor, FY26, C, OI_BUILD } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + F5.pe / 100, kev = 1 + F5.ev / 100, kb = 1 + FBRK.pe / 100;
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const gNeed = solveG(peMult), impliedG = solveG(price / epsSep28);
const fy = byFy.filter(r => r[0] >= 'FY22');
const cashPs = FY26.treasuryCr / C.profile.sharesIssuedCr, treEps = ((OI_BUILD[1].tre + OI_BUILD[2].tre) / 2) * 0.75 / F.shares, coreEps = epsSep28 - treEps;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy or Add, ${nHold} Hold, ${nSell} Sell; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}; the disclosed method is P/E on FY28E (11.3-16x)`,
  blocks: [
    { p: `We count ${ST.length} broker views standing on ${ASOF_TXT}: ${nBuy} Buy or Add (Motilal Oswal, Choice), ${nHold} Hold (IDBI Capital, Antique, Axis Securities) and ${nSell} Sell (BOB Capital Markets). Targets have a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)}: all but BOB's ₹418 are 30-45% above the ₹${price} close, because the stock fell ~19% from ₹521 on the Q1FY27 results day (29-Jul-2026) with no new company news we could find. Three notes we read in full (BOB, Motilal Oswal and Choice, all 30-Jul-2026); three are known only from summaries. Every broker whose earlier target we have cut it in 2026 (Motilal Oswal ₹1,000 → 640 → 610; BOB ₹488 → 418; Choice ₹650 → 550), and Motilal cut its multiple from 17x to 16x. **Method:** all three brokers that disclose one use **P/E on FY28E EPS**: BOB 11.3x (a 20% discount to a Tier-1 benchmark set at FY15-20 average less 2 SD), Choice 14x, Motilal Oswal 16x.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(c => [rup(c)]), source: 'Broker notes (BOB, Motilal Oswal, Choice; Jul-2026) and GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ['Mid-cap factor: Coforge, Persistent, Mphasis, LTTS (sensitivity)', '', '', pc1(FMID.pe), '', '', pc1(FMID.ev)],
  ['Zensar itself (not used)', n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: 'Screener.in P/E and EV/EBITDA history (weekly, from 30-Sep-2021); current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our recomputation matches the sector-factor.js run exactly: -31.30% P/E and -34.60% EV/EBITDA for the nine names.' } };
const breakTable = { exhibit: { type: 'table', title: 'Post-reset window: the nine peers\' P/E move against their own median since 1-Apr-2023 (sensitivity)', head: ['Peer', 'P/E now', 'Median since 1-Apr-23', 'Move'], rows: [
  ...FBRK.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move)]),
  { hl: true, cells: ['**Same-window factor (median)**', '', '', `**${pc1(FBRK.pe)}**`] },
  [`Zensar forward P/E since 1-Apr-2023 (${HBRK.n} points)`, '', `${n1(HBRK.med)}x`, `→ ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SENSV[2].m}x`],
], source: 'Screener.in; asof-peers; GAM Research (ZENSARTECH.mult.js). EV/EBITDA same-window factor ' + pc1(FBRK.ev) + '.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the stock trades at ${n1(price / epsSep28)}x, and about a third of its value is cash`,
  blocks: [
    ...streetBlocks('ZENSARTECH', {
      rating,
      streetIntro: 'Every broker that discloses a method values Zensar on **P/E on FY28E EPS**. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on || '–', rup(s.note || '')]),
      ourThesis: 'Same method and nearly the same earnings as BOB; a higher multiple because the rule anchors on Zensar\'s own history, cut by the sector\'s de-rating',
      streetSource: 'BOB Capital Markets, Motilal Oswal and Choice notes (30-Jul-2026, read in full); IDBI Capital (Trendlyne summary), Antique (Business Today, 27-May-2026), Axis Securities (Trendlyne, 27-Apr-2026). * = summary only, not verified against the note; n.d. = not disclosed in what we could read.',
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the IT sector has moved against its own five-year median. Zensar is outside the nine-name IT set, so the factor is the full set\'s median. No growth premium and no blend with the stock\'s own move. EPS doubled in FY24, so the post-reset window is shown as a flagged sensitivity (1-Dec decision).',
      derivation: [
        ['1. Trough check', `${TROUGH_ROWS.map(t => `${t.y} ₹${n1(t.eps)} = ${Math.round(t.ratio * 100)}% of the prior three-year peak`).join('; ')}. The rule needs a loss or below 50%: none. The turnaround rule (loss or near-zero EPS) does not apply: FY23 was a dip, not a collapse`, 'No trough years; full window used'],
        ['2. Its own history (base)', `Every fifth weekly close from 1-Apr-2021 ÷ next full year's EPS (reported; FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year the point is dated: ${fy.map(([y, m, n]) => `${y} ${n1(m)}x (${n})`).join(', ')}. On FY26 EPS before the Labour Codes charge (₹${n1(EPS26ADJ)} vs ₹${n1(EPS26)}): ${n1(HA.med)}x`, `${n1(HB.med)}x`],
        ['3. Regime break? Earnings, yes (FLAG)', `EPS went ₹18.4 (FY22) → ₹14.5 (FY23) → ₹29.3 (FY24) on the margin reset after the CEO change (23-Jan-2023). With the house mapping, FY22-dated points sit on the depressed FY23 EPS (27.0x) and FY23-dated points on the doubled FY24 EPS (8.4x); the two roughly cancel. FY17-FY21 median ${n1(PRE.med)}x; last six months ${n1(HL6.med)}x. Per the 1-Dec decision we publish on the rule as written and show the post-reset window with its own factor`, `Post-reset: ${n1(HBRK.med)}x × ${kb.toFixed(3)} (peers ${pc1(FBRK.pe)} since Apr-2023) = ${SENSV[2].m}x → ₹${n0(SENSV[2].v)} (${ratingFor(SENSV[2].up)})`],
        ['4. Sector factor, five years', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.rows.map(fr).join(', ')}: median ${pc1(F5.pe)}. Zensar's own move was ${pc1(OWN.move)}: it de-rated ${n1(F5.pe - OWN.move)} pts more than the sector`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Sensitivities (not the base)', SENSV.slice(1).map(s => `${s.k}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${ratingFor(s.up)})`).join('; '), `${SENSV.slice(1).filter(s => ratingFor(s.up) === rating).length} of ${SENSV.length - 1} rows give the same ${rating}; only Zensar's own move (${SENSV[5].m}x) does not`],
        ['6. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26)}. A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(roeFwd)}% ROE: ${n1(justified(4))}x for 4%, ${n1(justified(6))}x for 6%, ${n1(justified(8))}x for 8% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth on this formula, above our ~${n1(epsCagrFwd)}%; the formula ignores the ~₹${n0(cashPs)} a share of treasury, which carries part of the value`],
        ['7. The street and the price', `The street's ${streetMult}x FY28E on our EPS gives ₹${n0(streetAtOurs)}. At ₹${price} the stock trades at ${n1(price / epsSep28)}x our Sep-28E and ${n1(price / eps[1])}x FY28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever. Net of ₹${n0(cashPs)} a share of treasury (Mar-26), the business trades at ~${n1((price - cashPs) / coreEps)}x Sep-28E earnings before treasury income`, `Our ${peMult}x is ~${n1(peMult / (price / epsSep28))}x the market's multiple`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS; broker notes; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net treasury gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is its ${n1(HEV.med)}x median forward EV/EBITDA since Apr-2021 × ${kev.toFixed(3)} (the peers' five-year EV/EBITDA move, ${pc1(F5.ev)}); post-reset median ${n1(HEVB.med)}x. The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'} the target: at a 12.5% cost of equity, ~6% rupee growth and a 15.5% margin, the cash flows plus ₹${n0(FY26.treasuryCr)} cr of treasury support more than today's price. Both cross-checks sit above the P/E target because they count the cash directly; the P/E target is the conservative one.`,
    }),
    factorTable,
    breakTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Apr-2021: ${n1(HB.med)}x median; ${n1(chart.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth week, house points); actual EPS, GAM estimates FY27-28E. The FY22 spike (on depressed FY23 EPS) and the FY23 trough (on the doubled FY24 EPS) are the earnings reset.' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k, `${n1(s.med)}x`, pc1(s.f), `${s.m}x`, n0(s.v), pc1(s.up), ratingFor(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([
      ['EV/EBITDA, five years (cross-check)', `${n1(HEV.med)}x`, pc1(F5.ev), `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100), ratingFor((mv('ev').value / price - 1) * 100)],
      ['DCF (cross-check)', '–', '–', '–', n0(mv('dcf').value), pc1((mv('dcf').value / price - 1) * 100), ratingFor((mv('dcf').value / price - 1) * 100)],
      [`Street median multiple (${streetMult}x FY28E) on our FY28E EPS`, '–', '–', `${streetMult}x`, n0(streetAtOurs), pc1((streetAtOurs / price - 1) * 100), ratingFor((streetAtOurs / price - 1) * 100)],
    ]), source: 'GAM Research (ZENSARTECH.mult.js); ratings from src/ratings.js' } },
    ...require('./ZENSARTECH.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./ZENSARTECH.part4b') };
