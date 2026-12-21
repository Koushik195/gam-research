// KPIL report, part 5: street view and valuation (own forward P/E x capital-goods sector move, sensitivities, SOTP form, DCF, peers).
const X = require('./KPIL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, OWN, OWNW, OWNX, OWN23, OWN24, OWN12, OWNPRE, byFY, fwdNow, sepNow, trailPe, P, dr5, med5, CG, CONS, sector5, sectorEv, subsets, k5, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, evNow, DCFALT, SOTP, LMG, SUBS, mv, rating, ratingAt, ST, medTp, medTpQ1, nBuy, nHold, sd, epsCagr, PEERS, stMults, stMult, tpAt, ND } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const dcfV = Math.round(mv('dcf').value / 10) * 10;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: five Buys and one Accumulate; median target ₹${n0(medTp)}, all on 16-20x FY28E earnings`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes and company filings to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street.** Our earnings are close to the brokers' for FY28E. The gap is the multiple: the median broker pays ${stMult}x, and the multiple investors have actually paid for Kalpataru's next-year earnings since April 2021 has a median of ${n1(OWN.med)}x, which our rule turns into ${peMult}x after the sector adjustment. Brokers' multiples have risen with the share price (PL's target implies 16x, the others 18-20x); ours is anchored on five years of history. At the street's ${stMult}x our own EPS would give ₹${n0(tpAt(stMult))}, a BUY on our rule.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since Apr-2021 × five-year move of the capital-goods set (Kalpataru left out)**', `${n1(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('Sector move from the construction set instead (L&T, HG Infra, Ahluwalia, NCC)', `${n1(OWN.med)}x × ${kx(subsets.cons)}`, ALT.cons, altTp.cons),
  row('Capital-goods set with Kalpataru left in (six names)', `${n1(OWN.med)}x × ${kx(subsets.cg6)}`, ALT.cg6, altTp.cg6),
  row('Sector move from L&T alone (the only name in both sets)', `${n1(OWN.med)}x × ${kx(subsets.lt)}`, ALT.lt, altTp.lt),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row('Same as base, on every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Same as base, EPS before exceptional items', `${n1(OWNX.med)}x × ${k5.toFixed(3)}`, ALT.exExc, altTp.exExc),
  row('Window from Apr-2023 (after the JMC merger) × same-window sector move', `${n1(OWN23.med)}x × ${kx(subsets.w23)}`, ALT.w23, altTp.w23),
  row('Window from Apr-2024 × same-window sector move', `${n1(OWN24.med)}x × ${kx(subsets.w24)}`, ALT.w24, altTp.w24),
  row('Last 12 months × same-window sector move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row('Before the re-rating only (dates to Mar-2023) × five-year sector move', `${n1(OWNPRE.med)}x × ${k5.toFixed(3)}`, ALT.pre, altTp.pre),
  row(`Street: median disclosed P/E (${Math.min(...stMults)}-${Math.max(...stMults)}x) on our Sep-28E EPS`, 'Five brokers', stMult, tpAt(stMult)),
  ['Street form: sum of the parts (core EPS at our multiple + subsidiaries)', `₹${n1(SOTP.coreEps)} × ${peMult}x + ₹${n0(SOTP.subsPs)}`, `${peMult}x`, n0(SOTP.base), up(SOTP.base), ratingAt(SOTP.base)],
  ['Street form at the street\'s 18x on core EPS', `₹${n1(SOTP.coreEps)} × 18x + ₹${n0(SOTP.subsPs)}`, '18x', n0(SOTP.st18), up(SOTP.st18), ratingAt(SOTP.st18)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    ...streetBlocks('KPIL', {
      rating,
      streetIntro: `Every broker with a disclosed method values Kalpataru on **P/E**, on FY28E or mid-2028 earnings, at ${Math.min(...stMults)}-${Math.max(...stMults)}x. Four of the five apply it to standalone earnings and add the subsidiaries (Linjemontage, the logistics and road companies) at book or invested value, about 5% of the total; ICICI Direct applies it to consolidated EPS. We use P/E on **consolidated** Sep-28E earnings (half FY28E, half FY29E): consolidated is the only basis on which the stock's own multiple history is like for like, because JMC Projects was a part-owned subsidiary until 2023 and sat outside standalone earnings. The street's sum-of-the-parts form is rebuilt as a sensitivity row below; it gives a similar answer. The "At our EPS" column applies each broker's multiple to our consolidated EPS for its year.`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, /P\/E/.test(s.method || '') ? 'P/E' : (s.method || 'n.d.'), s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A well-run contractor with a clean balance sheet, priced close to what the market has paid for it over five years',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from Kalpataru's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). No year in the window is a trough on our test (EPS never fell below half its earlier high), so no dates are left out. Brokers place Kalpataru with capital goods (it is covered alongside KEC International and the power-equipment makers), so the sector move comes from our capital-goods set, with Kalpataru itself left out; the construction set is shown as a sensitivity.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on the EPS actually reported: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x (the last two on our estimates)`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Capital-goods set: trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${CG.map(rr).join(', ')}; median ${pc1(sector5)}. (Kalpataru's own: ${pc1(dr5.KPIL)}, left out)`, `${n1(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers (revenue 10-11%, margin 8.3% to 9.0%, lower interest)`, 'EPS fell from ₹45 in FY21 (with one-off gains) to ₹34 in FY25, then rose 78% in FY26: the record does not argue for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${CG.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; KEC ${n1(P.KEC.pe)}x, NCC ${n1(P.NCC.pe)}x; Kalpataru ${n1(P.KPIL.pe)}x`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: above the contractors, far below the equipment makers`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs our ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY29E`, 'A modest spread over the cost of equity: supports a mid-teens multiple, not 20x'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); capital-goods peer set per BHEL.ctx.js, construction set per NCC.ctx.js; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: `One-year-forward P/E: median ${n1(OWN.med)}x; ${n1(fwdNow)}x at the 30-Sep-2026 close (last point: 18-Sep weekly close)`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt) gives ₹${n0(mv('ev').value)}: ${evMult}x is Kalpataru's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the sector's ${pc1(sectorEv)} move on that measure; the stock is at ${n1(evNow)}x FY28E. It is lower than the P/E value because the company has cut its debt: the same equity value is now a higher share of enterprise value than in the past, so the historical EV multiple understates what the market pays for today's balance sheet. The DCF gives ₹${n0(dcfV)} at a ${n1(V.ke)}% cost of equity with working capital held at ${Math.round(F.owcPct)}% of revenue; our replica gives ₹${n0(DCFALT.d60)} if working capital on new revenue runs at 60 days and ₹${n0(DCFALT.d100)} at 100 days. A contractor with an 8.7% long-run margin and 5% terminal growth is not worth more than this on cash flows alone; the DCF is why we do not pay the street's multiple.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: `GAM Research; Screener.in P/E series; peers per BHEL.ctx.js and NCC.ctx.js. All P/E rows on our Sep-28E EPS of ₹${n1(epsSep.base)}. Sum of the parts: core EPS is consolidated Sep-28E EPS less our estimate of Linjemontage's share (FY26 profit before tax about ₹${LMG.pbt26} cr, ${LMG.stake}% owned); subsidiaries at PL's values (Linjemontage ₹${SUBS.lmg} cr, Shree Shubham ₹${SUBS.ssl} cr, road assets ₹${SUBS.roads} cr; Fasttel nil)` } },
    { callout: `**How much the peer set matters.** The capital-goods set's median (${pc1(sector5)}) is one name's figure, Thermax's: two members trade 27-29% above their own medians (CG Power, Cummins) and two about 10% below (L&T, Triveni Turbine), so removing any one name moves the median to the mid-point of a wide gap. With Kalpataru left in, the median is ${pc1(subsets.cg6)} and the target ₹${n0(altTp.cg6)}; on the construction set (${pc1(subsets.cons)}) it is ₹${n0(altTp.cons)}, a SELL on our rule at −${Math.abs(Math.round((altTp.cons / price - 1) * 100))}%. Three rows rate SELL (the construction set, L&T alone, the pre-2023 window), none rates BUY on a history-based multiple, and the rest rate HOLD: the targets run from ₹${n0(altTp.cons)} to ₹${n0(altTp.w23)} around ₹{{dcf.tp|num}}. Only the street's own multiple gives a BUY.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (upper quartile of the own series × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (lower quartile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt incl. leases at Mar-27 (shown as negative net cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}% (risk-free ${AS.dcf.rf}% + ${AS.dcf.beta} × ${AS.dcf.erp}%), terminal growth ${AS.dcf.terminalGrowth}%; net debt is small, so cost of equity is close to the cost of capital` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Capital-goods and construction peers at the ${ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'KPIL' ? '**Kalpataru Projects**' : shortName(p.symbol), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. All rows on Screener's basis, which counts bank charges as interest and uses its own trailing EPS: Kalpataru's margin is 8.3% on its own basis and its P/E ${n1(trailPe)}x on the last four quarters' reported EPS; its ROE is ${n1(A.roe[b])}% on year-end net worth in our model against Screener's ${P.KPIL.roe}%. Capital-goods set: ${CG.map(shortName).join(', ')}; construction set: ${CONS.map(shortName).join(', ')}; KEC shown for reference (left out of both sets as trough-distorted)` } },
  ],
};
module.exports = { street, valuation };
