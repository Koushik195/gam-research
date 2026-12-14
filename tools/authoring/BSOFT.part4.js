// BSOFT report, part 4: street view and valuation (street table, derivation with the five-year factor table, the mid-cap
// sensitivity and the regime-break check, forward P/E since Apr-2021, cross-checks, sensitivities). Scenarios, DCF and peers
// in part4a; risks in part4b.
const X = require('./BSOFT.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, F, AS, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HR, HBRK, HL6, HPRE, HEV, HEVB, byFy, F5, FMID, FBRK, OWN, MULT, SENSV, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26ADJ, EPS26, chart, streetMult, streetAtOurs, ratingFor, mcap, Q1, SHARES_ASOF, OI_BUILD, exCashPe, FY23 } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + F5.pe / 100, kev = 1 + F5.ev / 100, kb = 1 + FBRK.pe / 100, km = 1 + FMID.pe / 100;
const fy = byFy.filter(r => r[0] >= 'FY22');
// Ex-cash test: operating profit (FY28E) = PAT less after-tax treasury income; operating equity = net worth less treasury
const t = 1 - AS.taxRate[1] / 100, opPat = F.pat[1] - OI_BUILD[1].tre * t, opRoe = opPat / (F.netWorth[1] - F.treasury[1]) * 100;
const justified = g => (1 - g / opRoe) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = -5, hi = V.ke - 0.3; for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const tpExCash = (V.tp * SHARES_ASOF - Q1.cashCr) / opPat;
const brk = SENSV[3];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Add, ${nHold} Hold, ${nSell} Sell; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}, all cut after Q1FY27; the method is P/E at 10.6-14x`,
  blocks: [
    { p: `We count ${ST.length} broker views standing on ${ASOF_TXT}, all published after the Q1FY27 results (29-Jul-2026): ${nBuy} Add (Emkay), ${nHold} Hold (ICICI Direct, IDBI Capital, Arihant) and ${nSell} Sell (BOB Capital Markets). Targets have a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)}. Four come from notes we read in full; IDBI Capital's is from a research-report listing (its note needs a login, which we did not bypass). Every broker with a known earlier target cut it: ICICI Direct ₹400 → ₹300 (multiple 17x → 12x), BOB Capital ₹325 → ₹247, IDBI ₹430 → ₹336 (and Buy → Hold). **Method:** all four that disclose one use **P/E**: Emkay 14x Jun-28E, ICICI Direct 12x FY28E, BOB Capital 10.6x (a 25% discount to its 14.1x benchmark for Tier-1 IT) and Arihant 11.5x FY29E. The street's EPS (average ₹${n1(X.stAvg('FY27E'))} / ₹${n1(X.stAvg('FY28E'))} for FY27E/28E) is close to ours (₹${n1(eps[0])} / ₹${n1(eps[1])}); the debate is the multiple.` },
    { h: 'What the brokers argue' },
    { bullets: ST.map(s => `**${s.broker}** (${s.rating}, ₹${s.tp}): ${rup(s.note || '')}`) },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ['Mid-cap four only: Coforge, Persistent, Mphasis, LTTS (sensitivity)', '', '', pc1(FMID.pe), '', '', pc1(FMID.ev)],
  [`Birlasoft itself (not used)`, n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: 'Screener.in P/E and EV/EBITDA history (weekly, from 30-Sep-2021); current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our recomputation matches the sector-factor.js run exactly: -31.30% P/E and -34.60% EV/EBITDA for the nine names. Birlasoft is outside the set, so the full set\'s median applies.' } };
const breakTable = { exhibit: { type: 'table', title: 'Post-break window: the nine peers\' P/E against their own median since 1-Apr-2025 (sensitivity)', head: ['Peer', 'P/E now', 'Median since 1-Apr-25', 'Move'], rows: [
  ...FBRK.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move)]),
  { hl: true, cells: ['**Same-window factor (median)**', '', '', `**${pc1(FBRK.pe)}**`] },
  [`Birlasoft forward P/E since 1-Apr-2025 (${HBRK.n} points)`, '', `${n1(HBRK.med)}x`, `→ ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${brk.m}x`],
], source: 'Screener.in; asof-peers; GAM Research (BSOFT.mult.js). EV/EBITDA same-window factor ' + pc1(FBRK.ev) + '.' } };
const troughTable = { exhibit: { type: 'table', title: 'Trough test: EPS against the best of the prior three years', head: ['Year', 'EPS before one-offs (₹)', 'Reported EPS (₹)', 'Prior peak (₹)', 'Ratio (before one-offs)', 'Ratio (reported)', 'Trough?'], rows: TROUGH_ROWS.map(t0 => [t0.y, n1(t0.eps), n1(t0.epsRep), n1(t0.peak), `${Math.round(t0.ratio * 100)}%`, `${Math.round(t0.ratioRep * 100)}%`, t0.trough ? 'Yes' : 'No']), source: 'Screener.in EPS; company adjusted EPS (FY26); FY23 before the Invacare provision (after 25% tax); GAM estimates FY27-28E. Rule: a loss or EPS below 50% of the prior three-year peak.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a BUY by ten points, with a regime-break flag that would make it a HOLD`,
  blocks: [
    ...streetBlocks('BSOFT', {
      rating,
      streetIntro: 'Every broker that discloses a method values Birlasoft on **P/E** (FY28E, Jun-28E or FY29E). We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on || '–', rup((s.note || '').split('; ')[0])]),
      ourThesis: 'Same method and similar earnings; a higher multiple, because the rule credits back the part of the de-rating that the IT sector did not share',
      streetSource: 'Emkay, ICICI Direct and BOB Capital Markets notes (29-Jul-2026); Arihant Capital (5-Aug-2026); IDBI Capital from a research-report listing. * = not verified against the note; n.d. = not disclosed in what we could read. BOB Capital\'s Jun-28E basis is inferred from its 10.6x and ₹247.',
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the IT sector has moved against its own five-year median. Birlasoft is outside the nine-name IT set, so the factor is the full set\'s median. No growth premium and no blend with the stock\'s own move. The post-break window is shown as a flagged sensitivity (1-Dec decision).',
      derivation: [
        ['1. Window and trough check', `Birlasoft in its present form dates from the Jan-2019 merger (KPIT's IT business into Birlasoft; engineering demerged as KPIT Technologies). The window from Apr-2021 is entirely post-merger: share count ~27.4-28.0 cr throughout (only change: the Aug-2022 buyback of 7.8 m shares), price and EPS series continuous. On EPS before one-offs no year is a loss or below 50% of its prior three-year peak (FY23 ${Math.round(TROUGH_ROWS[0].ratio * 100)}%, FY25 ${Math.round(TROUGH_ROWS[2].ratio * 100)}%); the turnaround rule does not apply`, 'No trough years; full window used'],
        ['2. Its own history (base)', `Every fifth weekly close from 1-Apr-2021 ÷ next full year's EPS (FY23 ₹${n1(X.adj[2023])} before the ₹${n0(FY23.invacareProvisionCr)} cr Invacare provision, ₹${n1(X.rep[2023])} reported; FY26 ₹${n1(EPS26ADJ)} adjusted, ₹${n1(EPS26)} reported; FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year the point is dated: ${fy.map(([y, m, n]) => `${y} ${n1(m)}x (${n})`).join(', ')}. On reported EPS: ${n1(HR.med)}x`, `${n1(HB.med)}x`],
        ['3. Regime break? Yes (FLAG)', `Forward P/E was ${n1(HPRE.med)}x (median) from Apr-2021 to Mar-2025, ${n1(HBRK.med)}x since Apr-2025 (when revenue started to shrink) and ${n1(HL6.med)}x in the last six months. Per the 1-Dec decision we publish on the rule as written and show the post-break window with its own same-window factor`, `Post-break: ${n1(HBRK.med)}x × ${kb.toFixed(3)} (peers ${pc1(FBRK.pe)} since Apr-2025) = ${brk.m}x → ₹${n0(brk.v)} (${pc1(brk.up)}, ${ratingFor(brk.up)})`],
        ['4. Sector factor, five years', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.rows.map(fr).join(', ')}: median ${pc1(F5.pe)}. Birlasoft's own move was ${pc1(OWN.move)}: it de-rated ${n1(F5.pe - OWN.move)} pts more than the sector. Mid-cap four only: ${pc1(FMID.pe)} (sensitivity)`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Sensitivities (not the base)', SENSV.slice(1).map(s => `${s.k.split(' (')[0]}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${ratingFor(s.up)})`).join('; '), `${SENSV.slice(1).filter(s => ratingFor(s.up) === rating).length} of ${SENSV.length - 1} rows give the same ${rating}`],
        ['6. Cash and growth (test)', `A third of the value is cash earning ~5% pre-tax. Without it, FY28E operating profit is ₹${n0(opPat)} cr on ~₹${n0(F.netWorth[1] - F.treasury[1])} cr of operating equity (ROE ~${Math.round(opRoe)}%). Our target pays ${n1(tpExCash)}x that profit after taking out Jun-2026 cash; the market pays ${n1(exCashPe)}x. At a ${n1(V.ke)}% cost of equity, a Gordon-growth multiple on these returns is ${n1(justified(2))}x for 2% growth, ${n1(justified(4))}x for 4% and ${n1(justified(6))}x for 6%`, `Our target needs ~${n1(solveG(tpExCash))}% long-run growth; today's price ~${n1(solveG(exCashPe))}%`],
        ['7. The street and the price', `The street's median ${streetMult}x on our Sep-28E EPS gives ₹${n0(streetAtOurs)}. At ₹${n0(price)} the stock trades at ${n1(price / epsSep28)}x our Sep-28E and ${n1(price / eps[1])}x FY28E EPS`, `Our ${peMult}x is ~${n1(peMult / (price / epsSep28))}x the market's multiple`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS before one-offs; broker notes; GAM Research (BSOFT.mult.js)`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net cash gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is its ${n1(HEV.med)}x median forward EV/EBITDA since Apr-2021 × ${kev.toFixed(3)} (the peers' five-year EV/EBITDA move, ${pc1(F5.ev)}); on the post-break median (${n1(HEVB.med)}x) it would be lower. The DCF (₹${n0(mv('dcf').value)}; cost of equity ${n1(V.ke)}%, growth fading to ${AS.dcf.fadeGrowthTo}%, margin to ${AS.dcf.fadeMarginTo}%) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'}. Both sit above the P/E answer mainly because they count the cash pile in full, while P/E counts only its ~5% interest. They support the direction of the call; neither is blended in.`,
    }),
    factorTable,
    troughTable,
    breakTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Apr-2021: ${n1(HB.med)}x median; ${n1(chart.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x; before one-offs)', x: chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: HBRK.med, text: `Median since Apr-2025: ${n1(HBRK.med)}x`, color: '#7a7a7a' }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (house points: every fifth week); FY22-26 actual EPS (FY23 and FY26 before one-offs), FY27E-28E GAM.' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k, `${n1(s.med)}x`, pc1(s.f), `${s.m}x`, n0(s.v), pc1(s.up), ratingFor(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([['EV/EBITDA, five years (cross-check)', `${n1(HEV.med)}x`, pc1(F5.ev), `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100), ratingFor((mv('ev').value / price - 1) * 100)], [`The street's median ${streetMult}x on our Sep-28E EPS (not the rule)`, '–', '–', `${streetMult}x`, n0(streetAtOurs), pc1((streetAtOurs / price - 1) * 100), ratingFor((streetAtOurs / price - 1) * 100)]]), source: 'GAM Research (BSOFT.mult.js); values rounded to Rs10' } },
    ...require('./BSOFT.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./BSOFT.part4b') };
