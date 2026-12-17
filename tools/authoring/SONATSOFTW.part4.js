// SONATSOFTW report, part 4: street view and valuation (street table, derivation with the five-year factor table and the
// regime-break check, forward P/E since Apr-2021, cross-checks, sensitivities). Scenarios, DCF and peers in part4a; risks in
// part4b.
const X = require('./SONATSOFTW.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HR, HBRK, HL6, HEV, HEVB, PRE, byFy, F5, FBRK, FMID, OWN, MULT, SENSV, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26ADJ, EPS26, EPS24ADJ, chart, chartRep, streetMult, streetAtOurs, ratingFor, FY26, EMK, ICI, netCash0 } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + F5.pe / 100, kev = 1 + F5.ev / 100, kb = 1 + FBRK.pe / 100;
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const gNeed = solveG(peMult), impliedG = solveG(price / epsSep28);
const fy = byFy.filter(r => r[0] >= 'FY22'), same = SENSV.slice(1).filter(s => ratingFor(s.up) === rating).length;
const cons = D.street.consensus, vt = key => mv(key).value, upOf = v => (v / price - 1) * 100;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy or Add, ${nHold} Hold, ${nSell} Sell; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}; the disclosed method is P/E (14-16x) on FY28E or Jun-28E EPS`,
  blocks: [
    { p: `We found ${ST.length} broker views standing on ${ASOF_TXT}: ${nBuy} Buy or Add (Emkay, Deven Choksey) and ${nHold} Hold (ICICI Direct, IDBI Capital); no Sell. Targets run from ₹${n0(tps[0])} to ₹${n0(tps.at(-1))}, with a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)}; a consensus of ${cons.analysts} analysts on 21-Aug-2026 averaged ₹${n0(cons.avgTp)}. All of these were set with the stock near ₹318-319 after the Q1FY27 results; it then fell 19% to ₹${price} with no company news that we found, which is why every target now shows upside. We read two notes in full (Emkay, 7-Aug-2026; ICICI Direct, 10-Aug-2026) and know two from listings only. **Method:** both brokers that disclose one use a **forward P/E**: Emkay ${EMK.multiple} on ${EMK.on} EPS, ICICI Direct ${ICI.multiple} on ${ICI.on} EPS. Emkay downgraded from Buy to Add on 7-Aug-2026 and cut FY27-29E EPS by 3-8%; ICICI Direct cut FY27E/FY28E EPS by 4.8%/4.1%.` },
    { exhibit: { type: 'table', title: 'Target history we could trace', head: ['Broker', 'Date', 'Rating', 'Target (₹)'], rows: [...ST.map(s => [s.broker.replace(/ \(.*\)$/, ''), shortDate(s.date), s.rating, n0(s.tp)]), ...D.street.history.map(h => [h.broker, shortDate(h.date), h.rating, n0(h.tp)])].sort((a, b2) => a[0].localeCompare(b2[0])), source: 'Broker notes and Trendlyne listings (Feb-Aug 2026). Earlier targets are from listings, not verified against the notes.' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(c => [rup(c)]), source: 'Emkay Global and ICICI Direct notes (Aug-2026); annual report FY26; earnings calls; GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ['Mid-cap factor: Coforge, Persistent, Mphasis, LTTS (sensitivity)', '', '', pc1(FMID.pe), '', '', pc1(FMID.ev)],
  ['Sonata itself (not used)', n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: 'Screener.in P/E and EV/EBITDA history (weekly, from 30-Sep-2021); current multiples at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Tech Mahindra is excluded from the set as in our other IT reports. Our recomputation matches the sector-factor.js figures: ' + pc1(F5.pe) + ' P/E and ' + pc1(F5.ev) + ' EV/EBITDA for the nine names.' } };
const breakTable = { exhibit: { type: 'table', title: 'Window after growth stopped: the nine peers\' P/E move against their own median since 1-Apr-2025 (flagged sensitivity)', head: ['Peer', 'P/E now', 'Median since 1-Apr-25', 'Move'], rows: [
  ...FBRK.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move)]),
  { hl: true, cells: ['**Same-window factor (median)**', '', '', `**${pc1(FBRK.pe)}**`] },
  [`Sonata forward P/E since 1-Apr-2025 (${HBRK.n} points)`, '', `${n1(HBRK.med)}x`, `→ ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SENSV[2].m}x`],
], source: 'Screener.in; GAM Research (SONATSOFTW.mult.js). EV/EBITDA same-window factor ' + pc1(FBRK.ev) + '.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the stock trades at ${n1(price / epsSep28)}x, and the BUY rests on about one point of upside`,
  blocks: [
    ...streetBlocks('SONATSOFTW', {
      rating,
      streetIntro: 'Both brokers that disclose a method value Sonata on a **forward P/E** of consolidated EPS. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker.replace(/ \(.*\)$/, '')} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on || '–', rup(s.note || '')]),
      ourThesis: 'Same method as the street and nearly the same multiple; a lower target because our FY28E EPS is below Emkay\'s and the price has since fallen 19%',
      streetSource: 'Emkay Global (7-Aug-2026) and ICICI Direct (10-Aug-2026) notes, read in full; Deven Choksey and IDBI Capital from Trendlyne listings. * = listing only, not verified against the note; n.d. = not disclosed in what we could read.',
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the IT sector has moved against its own five-year median. Sonata is outside the nine-name IT set, so the factor is the full set\'s median. No growth premium and no blend with the stock\'s own move. Because FY24 and FY26 carried material exceptional items, the own median is measured on EPS before them; the reported-EPS median is a sensitivity row.',
      derivation: [
        ['1. Trough check', `${TROUGH_ROWS.map(t => `${t.y} ₹${n1(t.eps)}${t.eps !== t.epsRep ? ` (reported ₹${n1(t.epsRep)})` : ''} = ${Math.round(t.ratio * 100)}% of the prior three-year peak`).join('; ')}. The rule needs a loss or below 50%: none, even on reported FY24 EPS (68%)`, 'No trough years; full window used'],
        ['2. Its own history (base)', `Every fifth weekly close from 1-Apr-2021 ÷ next full year's EPS (before exceptional items: FY24 ₹${n1(EPS24ADJ)} not ₹11.0, FY26 ₹${n1(EPS26ADJ)} not ₹${n1(EPS26)}; FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year the point is dated: ${fy.map(([y, m, n]) => `${y} ${n1(m)}x (${n})`).join(', ')}. On reported EPS: ${n1(HR.med)}x`, `${n1(HB.med)}x`],
        ['3. Regime break? Yes, in growth (FLAG)', `The stock traded at 21-53x on the points that use FY24 and FY25 EPS, after the Quant purchase lifted US$ revenue 34% in a year; US$ growth then stopped (FY25 +3.7%, FY26 −2.1%) and the multiple fell to 13-25x. Those points (21 of ${HB.n}) reflect growth expectations that were not met. Earlier history is lower still: FY17-FY21 median ${n1(PRE.med)}x; last six months ${n1(HL6.med)}x. Per the 1-Dec decision we publish on the rule as written and show the later window with its own factor`, `From 1-Apr-2025: ${n1(HBRK.med)}x × ${kb.toFixed(3)} (peers ${pc1(FBRK.pe)} over the same window) = ${SENSV[2].m}x → ₹${n0(SENSV[2].v)} (${ratingFor(SENSV[2].up)})`],
        ['4. Sector factor, five years', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.rows.map(fr).join(', ')}: median ${pc1(F5.pe)}. Sonata's own move was ${pc1(OWN.move)}: it de-rated ${n1(F5.pe - OWN.move)} points more than the sector`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Sensitivities (not the base)', SENSV.slice(1).map(s => `${s.k}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${ratingFor(s.up)})`).join('; '), `${same} of ${SENSV.length - 1} rows give the same ${rating}; the rows that use only recent or pre-2021 history, or Sonata's own move, do not`],
        ['6. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)} (before exceptional items). A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(roeFwd)}% ROE: ${n1(justified(4))}x for 4%, ${n1(justified(6))}x for 6%, ${n1(justified(8))}x for 8% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth on this formula; our three-year forecast is ~${n1(epsCagrFwd)}%`],
        ['7. The street and the price', `The street's ${streetMult}x (median of Emkay's 14x and ICICI Direct's 16x) on our FY28E EPS gives ₹${n0(streetAtOurs)}. At ₹${price} the stock trades at ${n1(price / epsSep28)}x our Sep-28E and ${n1(price / eps[1])}x FY28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever`, `Our ${peMult}x is ${n1(peMult / (price / epsSep28))}x the market's multiple and within half a turn of the street's`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS; broker notes; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr), adjusted for net cash, gives ₹${n0(vt('ev'))}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is the ${n1(HEV.med)}x median forward EV/EBITDA since Apr-2021 × ${kev.toFixed(3)} (the peers' five-year EV/EBITDA move, ${pc1(F5.ev)}); the median since 1-Apr-2025 is ${n1(HEVB.med)}x. Enterprise value in that history includes the Quant earn-out liability as debt. The DCF (₹${n0(vt('dcf'))}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'} the target at a ${n1(V.ke)}% cost of equity, growth fading to 7% and 5% in perpetuity, and a 6.4% consolidated margin; it is higher because the business needs little capital, so most of EBITDA after tax is free cash. Neither changes the conclusion: the value is close to ₹300, and the rating turns on a few rupees.`,
    }),
    factorTable,
    breakTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Apr-2021: ${n1(HB.med)}x median; ${n1(chart.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: chart.map(x => x[0]), series: [{ name: 'Forward P/E (EPS before exceptional items)', values: chart.map(x => x[1]), fmt: 'x', thin: true }, { name: 'On reported EPS', values: chartRep.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth week, house points); actual EPS, GAM estimates FY27-28E. The two lines differ only where the next year\'s EPS carried exceptional items (the points that use FY24 or FY26 EPS).' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k, `${n1(s.med)}x`, s.f ? pc1(s.f) : '–', `${s.m}x`, n0(s.v), pc1(s.up), ratingFor(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([
      ['EV/EBITDA, five years (cross-check)', `${n1(HEV.med)}x`, pc1(F5.ev), `${MULT.ev.base}x`, n0(vt('ev')), pc1(upOf(vt('ev'))), ratingFor(upOf(vt('ev')))],
      ['DCF (cross-check)', '–', '–', '–', n0(vt('dcf')), pc1(upOf(vt('dcf'))), ratingFor(upOf(vt('dcf')))],
      [`Street median multiple (${streetMult}x) on our FY28E EPS`, '–', '–', `${streetMult}x`, n0(streetAtOurs), pc1(upOf(streetAtOurs)), ratingFor(upOf(streetAtOurs))],
    ]), source: 'GAM Research (SONATSOFTW.mult.js); ratings from src/ratings.js' } },
    ...require('./SONATSOFTW.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./SONATSOFTW.part4b') };
