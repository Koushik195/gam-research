// AFFLE report, part 4: street view and valuation (street table, derivation with the five-year IT factor table, the
// regime-break check and the internet/platform sensitivity, forward P/E since Apr-2021, cross-checks, sensitivities).
// Scenarios, DCF and peers in part4a; risks in part4b.
const X = require('./AFFLE.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HBRK, HL6, HEV, HEVB, PRE, MID, byFy, F5, FBRK, FINT, INT_OUT, OWN, TECHM, MULT, SENSV, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26, chart, streetMult, streetAtOurs, ratingFor, tpDil, epsSep28Dil, dilSh, dilCash, W } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + F5.pe / 100, kev = 1 + F5.ev / 100, kb = 1 + FBRK.pe / 100, ki = 1 + FINT.pe / 100;
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const gNeed = solveG(peMult), impliedG = solveG(price / epsSep28);
const fy = byFy.filter(r => r[0] >= 'FY22');
const SI = SENSV[2], SB = SENSV[1], upDil = (tpDil / price - 1) * 100;
const OUT_WHY = { CARTRADE: 'CarTrade: loss years, 51 negative P/E points', NAZARA: 'Nazara: distorted EPS, move −86%', ETERNAL: 'Eternal: P/E history only from 2024, above 700x', POLICYBZR: 'PB Fintech: history only from 2024', NYKAA: 'Nykaa: P/E above 300x', EASEMYTRIP: 'EaseMyTrip: small and volatile, move +55%' };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${ST.length} Buy; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}; the disclosed method is P/E on FY28E (40-45x)`,
  blocks: [
    { p: `We found ${ST.length} broker targets standing on ${ASOF_TXT}, all Buy: median ₹${n0(medTp)}, average ₹${n0(avgTp)}. Only two notes were public in full: **ICICI Securities** (10-Aug-2026, after Q1FY27: Buy, ₹2,000 = 40x FY28E EPS of ₹50.4, cut from ₹2,060) and **Mirae Asset Sharekhan** (3-Feb-2026: Buy, ₹2,100 = 45x FY28E). Axis Securities (₹1,840, 7-Sep-2026), Keynote (₹1,973, cut after Q1) and Anand Rathi (₹2,000, Dec-2025) come from aggregator listings. **Method:** every broker that discloses one uses **P/E on FY28E**, at 40-45x (Axis used 41x in Nov-2025). Fourteen brokers attend the calls, so the coverage we could see is partial; one headline reported a downgrade to Hold by Batlivala & Karani (target ₹2,140) whose date we could not confirm. The street's EPS (median ₹${n1(X.stEps('FY27E'))} FY27E, ₹${n1(X.stEps('FY28E'))} FY28E) is close to ours for FY27E and above it for FY28E.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(c => [c.what, c.who]).map(r => r.map(rup)), source: 'Earnings-call transcripts (May and Aug 2026); broker notes; GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ...FINT.rows.map(r => [`${shortName(r.s)} (internet, sensitivity)`, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  ['Internet/platform factor: Info Edge, IndiaMART, Just Dial, Matrimony.com (sensitivity)', '', '', pc1(FINT.pe), '', '', pc1(FINT.ev)],
  [`Tech Mahindra (excluded from the IT set: FY24 trough)`, n1(TECHM.cur), n1(TECHM.med), pc1(TECHM.move), '', '', ''],
  [`Affle itself (not used)`, n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: `Screener.in P/E and EV/EBITDA history (weekly, from 1-Oct-2021); current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our recomputation matches the sector-factor.js run exactly: -31.30% P/E and -34.60% EV/EBITDA for the nine names. Internet names left out of the sensitivity set: ${INT_OUT.map(s => OUT_WHY[s] || s).join('; ')}.` } };
const breakTable = { exhibit: { type: 'table', title: 'Post-bubble window: the nine peers\' P/E move against their own median since 1-Jul-2022 (sensitivity)', head: ['Peer', 'P/E now', 'Median since 1-Jul-22', 'Move'], rows: [
  ...FBRK.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move)]),
  { hl: true, cells: ['**Same-window factor (median)**', '', '', `**${pc1(FBRK.pe)}**`] },
  [`Affle forward P/E since 1-Jul-2022 (${HBRK.n} points)`, '', `${n1(HBRK.med)}x`, `→ ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SB.m}x`],
], source: 'Screener.in; asof-peers; GAM Research (AFFLE.mult.js). EV/EBITDA same-window factor ' + pc1(FBRK.ev) + '. Starting the window on 1-Apr-2022, 1-Apr-2023 or 1-Apr-2024 gives 32x, 28.5x and 30x: all HOLD.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; every rule-based variant, including the internet set, lands on HOLD`,
  blocks: [
    ...streetBlocks('AFFLE', {
      rating,
      streetIntro: 'Every broker that discloses a method values Affle on **P/E on FY28E**. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on === 'FY28E' ? 'FY28E' : s.on || '–', rup(s.note || '')]),
      ourThesis: 'Same method and similar earnings; a lower multiple, because the rule marks Affle\'s own history down by the sector\'s de-rating',
      streetSource: D.street.sources + ' * = aggregator listing, not verified against the note; n.d. = not disclosed in what we could read.',
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the sector has moved against its own five-year median. Affle is outside the nine-name IT set, so the factor is the full set\'s median. No growth premium and no blend with the stock\'s own move. Because the window opens inside the 2021-22 ad-tech peak, the post-bubble window is a flagged sensitivity (1-Dec decision); the internet/platform factor is a required sensitivity.',
      derivation: [
        ['1. Trough check', `${TROUGH_ROWS.map(t => `${t.y} ₹${n1(t.eps)} = ${Math.round(t.ratio * 100)}% of the prior peak`).join('; ')}. The rule needs a loss or below 50%: none (EPS has risen every year). No exceptional items in any year, so reported EPS is the base`, 'No trough years; full window used'],
        ['2. Its own history (base)', `Every fifth weekly close from 1-Apr-2021 ÷ next full year's EPS (FY22-26 actual, FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year the point is dated: ${fy.map(([y, m, n]) => `${y} ${n1(m)}x (${n})`).join(', ')}`, `${n1(HB.med)}x`],
        ['3. Regime break? Yes (FLAG)', `Forward P/E was ${n1(PRE.med)}x (median) from listing to Mar-2021, ${n1(MID.med)}x from Apr-2021 to Jun-2022 (the post-Covid ad-tech peak), ${n1(HBRK.med)}x since Jul-2022 and ${n1(HL6.med)}x in the last six months. The five-year window opens at the top (60.2x on 30-Apr-2021). Per the 1-Dec decision we publish on the rule as written and show the post-bubble window with its own factor`, `Post-bubble: ${n1(HBRK.med)}x × ${kb.toFixed(3)} (peers ${pc1(FBRK.pe)} since Jul-2022) = ${SB.m}x → ₹${n0(SB.v)} (${ratingFor(SB.up)})`],
        ['4. Sector factor, five years', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.rows.map(fr).join(', ')}: median ${pc1(F5.pe)}. Affle's own move was ${pc1(OWN.move)}: it de-rated ${n1(OWN.move - F5.pe)} pts less than the sector`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Internet/platform sensitivity (required)', `Info Edge, IndiaMART, Just Dial and Matrimony.com: the Indian listed internet names with five years of usable P/E history (the set used in our IndiaMART report); their median move is ${pc1(FINT.pe)} (EV/EBITDA ${pc1(FINT.ev)}). Left out: Eternal and PB Fintech (history only from 2024), Nykaa (P/E above 300x), CarTrade (loss years), Nazara (distorted EPS), EaseMyTrip (volatile). None sells ads on a CPCU model; they are the closest listed proxies`, `${n1(HB.med)}x × ${ki.toFixed(3)} = ${SI.m}x → ₹${n0(SI.v)} (${pc1(SI.up)}): ${ratingFor(SI.up)}, the same rating. A method-review item; the base is unchanged`],
        ['6. Other sensitivities (not the base)', [...SENSV.slice(3).map(s => `${s.k}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${ratingFor(s.up)})`), `Full warrant dilution (${n1(dilSh * 100)} lakh shares at ₹1,115.25, ₹${n0(dilCash)} cr more cash): Sep-28E EPS ₹${n1(epsSep28Dil)}, ₹${n0(tpDil)} (${pc1(upDil)}, ${ratingFor(upDil)})`].join('; '), `Only Affle's own move (${SENSV[4].m}x, not the rule) gives a BUY`],
        ['7. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26)}. A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(roeFwd)}% ROE: ${n1(justified(9))}x for 9%, ${n1(justified(10))}x for 10%, ${n1(justified(11))}x for 11% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth; ROE of ~15% limits what growth is worth`],
        ['8. The street and the price', `The street's ${streetMult}x FY28E on our EPS gives ₹${n0(streetAtOurs)}. At ₹${n0(price)} the stock trades at ${n1(price / epsSep28)}x our Sep-28E and ${n1(price / eps[1])}x FY28E`, `Our ${peMult}x is ~${n1(peMult / (price / epsSep28))}x the market's multiple; the street's is ~${n1(streetMult / (price / eps[1]))}x`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS; broker notes; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net cash gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is its ${n1(HEV.med)}x median forward EV/EBITDA since Apr-2021 × ${kev.toFixed(3)} (the peers' five-year EV/EBITDA move, ${pc1(F5.ev)}); it shares the regime-break problem (post-bubble median ${n1(HEVB.med)}x) and leaves out the ₹${n0(W.upfrontCr)} cr of warrant money (~₹${n0(W.upfrontCr / F.shares)} a share). The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% below the target and ${Math.round((1 - mv('dcf').value / price) * 100)}% below the price: at a ${n1(V.ke)}% cost of equity, with ~7% of revenue going into capitalised software and ~13% into working capital, growth fading from 17% to 7% and margins at ~23%, the cash flows do not support today's price. The market is paying for growth beyond our forecast or for acquisitions; we do not count either.`,
    }),
    factorTable,
    breakTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Apr-2021: ${n1(HB.med)}x median; ${n1(chart.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: HBRK.med, text: `Median since Jul-2022: ${n1(HBRK.med)}x`, color: '#7a7a7a' }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (house points: every fifth week); FY22-26 actual EPS, FY27E-28E GAM.' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k, `${n1(s.med)}x`, pc1(s.f), `${s.m}x`, n0(s.v), pc1(s.up), ratingFor(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([[`Full warrant dilution (base multiple on diluted Sep-28E EPS ₹${n1(epsSep28Dil)})`, `${n1(HB.med)}x`, pc1(F5.pe), `${peMult}x`, n0(tpDil), pc1(upDil), ratingFor(upDil)], ['EV/EBITDA, five years (cross-check)', `${n1(HEV.med)}x`, pc1(F5.ev), `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100), ratingFor((mv('ev').value / price - 1) * 100)], [`The street's ${streetMult}x on our FY28E EPS (not the rule)`, '–', '–', `${streetMult}x FY28E`, n0(streetAtOurs), pc1((streetAtOurs / price - 1) * 100), ratingFor((streetAtOurs / price - 1) * 100)]]), source: 'GAM Research (AFFLE.mult.js, AFFLE.ctx.js); values rounded to Rs10' } },
    ...require('./AFFLE.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./AFFLE.part4b') };
