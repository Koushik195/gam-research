// RITES report, part 5: street view and valuation (own forward P/E x railway-PSU sector move, regime-break flag, sensitivities, DCF, peers).
const X = require('./RITES.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, rup, sd, ASOF_TXT, price, b, OWN, OWNW, OWNPOST, OWNPRE, OWN24, OWN12, OWN26, GRIDS, nLow, nHigh, byFY, fwdNow, sepNow, trailPe, P, dr5, med5, RAIL, sector5, sectorEv, subsets, k5, shortName, peerPeMed, peerPeMin, peerPeMax, peerEvMed,
  MULT, ALT, altTp, epsSep, EVS, EVSPOST, evMULT, evNow, DCFALT, mv, rating, ratingAt, ST, medTp, nBuy, nHold, nSell, epsCagr, PEERS, CONS, PSUC, troughLine, epsBy } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc1((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const dcfV = Math.round(mv('dcf').value);
const street25 = Math.round(25 * F.eps[1] / 5) * 5; // PL Capital's and Elara's 25x FY28E on our FY28E EPS
const ritesDr = (trailPe / med5.RITES - 1) * 100;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buys, ${nHold} Holds, ${nSell} Sells; median target ₹${n0(medTp)}`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'How the targets have moved', head: ['Broker', 'Date', 'Rating', 'Target (₹)'], rows: D.street.history.map(r => r.map(rup)), source: rup(D.street.src) } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes, the annual report and company calls to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street.** All three brokers say Buy. We agree that the order book is real and the dividend safe; we disagree on what the book earns. The brokers' FY28E EPS of ₹${n1(ST.find(s => s.broker === 'PL Capital').eps.FY28E)} (PL Capital) and ₹${n1(ST.find(s => s.broker === 'Axis Securities').eps.FY28E)} (Axis Securities) need the EBITDA margin to stay near 22%; ours ({{F.eps.1|n2}}) has it near 20%, management's floor, because the growth is in exports and turnkey. On our EPS, the brokers' own 25x FY28E multiple would give ₹${n0(street25)}; their targets are higher mainly because their earnings are.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since Apr-2021 × five-year move of the railway PSUs**', `${n1(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('**Regime break: window from Jul-2023 (after the re-rating) × same-window sector move**', `${n1(OWNPOST.med)}x × ${kx(subsets.post)}`, ALT.post, altTp.post),
  row('**Regime break: window from Jul-2023 × five-year sector move**', `${n1(OWNPOST.med)}x × ${k5.toFixed(3)}`, ALT.postFive, altTp.postFive),
  row('**Regime break: window before Jul-2023 × five-year sector move**', `${n1(OWNPRE.med)}x × ${k5.toFixed(3)}`, ALT.pre, altTp.pre),
  row('Sampling: every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Sampling: the other four 5-week grids, lowest and highest', `${n1(Math.min(...GRIDS))}x and ${n1(Math.max(...GRIDS))}x × ${k5.toFixed(3)}`, `${ALT.gridLo}-${ALT.gridHi}`, altTp.gridLo).slice(0, 3).concat([`${n0(altTp.gridLo)}-${n0(altTp.gridHi)}`, `${up(altTp.gridLo)} to ${up(altTp.gridHi)}`, `${ratingAt(altTp.gridLo)} / ${ratingAt(altTp.gridHi)}`]),
  row('Peer set: railway PSUs without RVNL', `${n1(OWN.med)}x × ${kx(subsets.noRvnl)}`, ALT.noRvnl, altTp.noRvnl),
  row('Peer set: railway PSUs plus IRCTC', `${n1(OWN.med)}x × ${kx(subsets.withIrctc)}`, ALT.withIrctc, altTp.withIrctc),
  row('Peer set: government consultants and railway contractors (Engineers India, Ircon, RVNL, NBCC)', `${n1(OWN.med)}x × ${kx(subsets.psuc)}`, ALT.psuc, altTp.psuc),
  row('Peer set: construction contractors (the set in our NCC and NBCC reports)', `${n1(OWN.med)}x × ${kx(subsets.cons)}`, ALT.cons, altTp.cons),
  row('No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row('Window from Apr-2024 × same-window sector move', `${n1(OWN24.med)}x × ${kx(subsets.w24)}`, ALT.w24, altTp.w24),
  row('Last 12 months (weekly) × same-window sector move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row('Since 1-Apr-2026 (weekly) × same-window sector move', `${n1(OWN26.med)}x × ${kx(subsets.w26)}`, ALT.w26, altTp.w26),
  row('Railway PSUs\' median trailing P/E today, on our Sep-28E EPS', RAIL.map(s => `${n1(P[s].pe)}x`).join(', '), ALT.peers, altTp.peers),
  ['The brokers\' 25x FY28E (PL Capital, Elara) on our FY28E EPS', `25x × ₹${n1(F.eps[1])}`, '25x', n0(street25), up(street25), ratingAt(street25)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    ...streetBlocks('RITES', {
      rating,
      streetIntro: 'All three brokers with a disclosed method value RITES on **P/E** on FY28E earnings: PL Capital 25x, Elara 25x, Axis Securities 21x. We use P/E on Sep-28E earnings (half FY28E, half FY29E), applied to EPS after minorities, which already includes interest income and the joint ventures\' profit.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A good consultancy whose growth is in low-margin exports and turnkey; EPS grows about 4% a year to FY29E; the dividend supports the price',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from RITES's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). The trough rule is applied year by year: the forward years in the window are FY23 (EPS ₹${epsBy[2023].toFixed(2)}), FY24 (₹${epsBy[2024].toFixed(2)}), FY25 (₹${epsBy[2025].toFixed(2)}), FY26 (₹${epsBy[2026].toFixed(2)}) and our FY27-28E. None is a loss or below half the highest of the three years before it (the line for FY25 and FY26 is ₹${troughLine(2026).toFixed(2)}, half of FY23's EPS), so no year is left out. EPS was never near zero, so the turnaround rule does not apply.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on the EPS actually reported: median ${n1(OWN.med)}x (${OWN.n} points; quartiles ${n1(OWN.p25)}x and ${n1(OWN.p75)}x). ${nLow} points are below 15x (to mid-2023) and ${nHigh} above 40x (late 2023 to 2024). By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Railway PSUs: trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${RAIL.map(rr).join(', ')}; median ${pc1(sector5)}. The set splits two and two, so the median is the average of Ircon and Container Corporation`, `${n1(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers; the brokers have 12-19%`, 'No reason for a premium on our numbers'],
        ['4. Peers (check)', `Trailing P/E: ${RAIL.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; RITES ${n1(trailPe)}x`, `${peMult}x Sep-28E is ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: at the low end of the peers' ${n1(peerPeMin)}-${n1(peerPeMax)}x`],
        ['5. Returns and yield (check)', `ROE ${n1(A.roe[b])}% in FY26 vs our ${n1(V.ke)}% cost of equity; {{F.roe.1|pct}} in FY28E; dividend ₹{{F.dps.0|n2}} in FY27E`, `${peMult}x earnings with a ${AS.payout[0]}% payout is a dividend yield of about ${n1(AS.payout[1] / peMult)}% at the target`],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: 'One-year-forward P/E: 11-14x to mid-2023, 30-49x in 2024, about 22x today', yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury of about ₹${n0(F.treasury[1])} cr, which counts only owned cash and the joint ventures at book) gives ₹${n0(mv('ev').value)}: ${evMult}x is RITES's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 (on owned cash only) times the railway PSUs' ${pc1(sectorEv)} move; the stock is at ${n1(evNow)}x FY28E and the peers at ${n1(peerEvMed)}x trailing. It does not deduct REMC's minority, so it reads a little high. The DCF is ₹${n0(dcfV)}. It is low partly because our engine holds working capital at ${Math.round(F.owcPct)}% of revenue; with new revenue needing 20% our replica gives ₹${n0(DCFALT.d20)}, and at 10% ₹${n0(DCFALT.d10)}. A 12% cost of equity against 5% terminal growth also weighs on a business that pays out everything. We do not blend the cross-checks into the target.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series. All rows on our Sep-28E EPS of ₹' + n1(epsSep.base) + ' except the last' } },
    { callout: `**A regime break: read the target with this in mind.** Like other railway PSUs, RITES re-rated in 2023-24: its forward P/E was ${n1(OWNPRE.med)}x (median) before July 2023 and ${n1(OWNPOST.med)}x after. Unlike RVNL's, the series is continuous, and the rule's ${n1(OWN.med)}x median is close to where the stock trades today (${n1(fwdNow)}x FY28E). We publish on the rule as written (${peMult}x, {{dcf.tp|inr}}, ${rating}). The post-July-2023 window gives ${ALT.post}x and ₹${n0(altTp.post)} (${ratingAt(altTp.post)}) with its own sector move, ${ALT.postFive}x and ₹${n0(altTp.postFive)} with the five-year move; the pre-2023 window gives ${ALT.pre}x and ₹${n0(altTp.pre)}. **Which would we underwrite? The rule's answer.** The 2024 multiples were paid while investors expected inspection fees and exports to recover quickly; EPS then fell for two years. The windows that start after the peak (last 12 months: ₹${n0(altTp.r12)}; since April 2026: ₹${n0(altTp.w26)}) bracket the base. **The sector move is fragile:** the four peers split two and two (${RAIL.map(rr).join(', ')}); dropping RVNL alone takes the move to ${pc1(subsets.noRvnl)} and the target to ₹${n0(altTp.noRvnl)}. We keep the settled set.` },
    { callout: `**RITES is at its own five-year median; most peers are below theirs.** RITES's trailing P/E of ${n1(trailPe)}x is ${pc1(ritesDr)} against its own five-year median (${n1(med5.RITES)}x); Container Corporation and RailTel are about 26% below theirs, while Ircon and RVNL are above. We apply no extra adjustment; the sector move is the only adjustment the rule allows.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (the lowest trailing P/E among the railway PSUs today, Ircon's) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (owned cash and joint ventures at book, less leases; clients\' money excluded)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n0(dcfV)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Cost of equity ${n1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%, long-run EBITDA margin ${AS.dcf.fadeMarginTo}%. Free cash flow is before REMC's minority share` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹, rounded to the nearest 10): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Railway PSUs, consultants and contractors at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const me = p.symbol === 'RITES'; return [me ? '**RITES**' : shortName(p.symbol), me ? '–' : RAIL.includes(p.symbol) ? 'Base (railway PSU)' : CONS.includes(p.symbol) ? 'Construction (sensitivity)' : PSUC.includes(p.symbol) ? 'Consultants (sensitivity)' : 'Sensitivity', n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', me ? `${n1(A.ebitdaMargin[b])}%` : p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', me ? n1(trailPe) : n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', me ? pc1(ritesDr) : dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']; }), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. RITES's P/E is on the last four reported quarters (EPS ₹${n1(X.trailEps)}) and its margin after our patch; its EV/EBITDA is Screener's, which deducts all cash including clients' money. RITES is not part of the sector move. IRCTC is left out of the base set as in our RailTel and RVNL reports (its P/E history is not usable before May-2024)` } },
  ],
};
module.exports = { street, valuation };
