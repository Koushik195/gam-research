// KEC report, part 5: street view and valuation (own forward P/E x sector move, de-rating flag, sensitivities, DCF, peers).
const X = require('./KEC.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNW, OWNX, OWN23, OWN24, OWN12, OWN26, byFY, fwdNow, sepNow, trailPe, P, dr5, med5, SET, sector5, sectorEv, subsets, k5, k26, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, evNow, DCFALT, mv, rating, ratingAt, ST, medTp, medTpQ1, nBuy, nHold, nSell, sd, epsCagr, PEERS, stMults, stMult, tpAt, ND } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const geo = Math.min(...stMults);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nSell} negative; median target ₹${n1(medTp)}, all on 11-18x FY28E earnings`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes and company filings to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street, in both directions.** Our EPS is lower (FY28E ₹${n1(F.eps[1])} against ₹37-39) because we assume a lower margin and rising debt. Our multiple is far higher (${peMult}x against a median ${stMult}x) because the house rule anchors on what the market has paid for KEC's next-year earnings over five years, and brokers have cut their multiples with the share price (CD Research's target went from ₹999 to ₹610 in one note). The multiple is the whole of the gap between our target and theirs; we set out below why it should be read with care.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since Apr-2021 (trough year FY23 left out) × five-year sector move**', `${n1(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('Same, on every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Same, EPS before exceptional items', `${n1(OWNX.med)}x × ${k5.toFixed(3)}`, ALT.exExc, altTp.exExc),
  row('Window from Apr-2023 × same-window sector move', `${n1(OWN23.med)}x × ${kx(subsets.w23)}`, ALT.w23, altTp.w23),
  row('Window from Apr-2024 × same-window sector move', `${n1(OWN24.med)}x × ${kx(subsets.w24)}`, ALT.w24, altTp.w24),
  row('Last 12 months × same-window sector move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row('**After the de-rating only: since 1-Apr-2026 × same-window sector move (our bear multiple)**', `${n1(OWN26.med)}x × ${k26.toFixed(3)}`, ALT.w26, altTp.w26),
  row('Sector move from the two EPC names only (Kalpataru, L&T)', `${n1(OWN.med)}x × ${kx(subsets.epc)}`, ALT.epc, altTp.epc),
  row('Sector move without the two largest gainers (Cummins, CG Power)', `${n1(OWN.med)}x × ${kx(subsets.exTop)}`, ALT.exTop, altTp.exTop),
  row('No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row(`Street: median disclosed P/E (${Math.min(...stMults)}-${Math.max(...stMults)}x) on our Sep-28E EPS`, 'Eight brokers', stMult, tpAt(stMult)),
  row('Street low: Geojit\'s multiple on our Sep-28E EPS', 'Geojit (3-Sep-2026)', geo, tpAt(geo)),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the market now pays ${n1(sepNow)}x`,
  blocks: [
    ...streetBlocks('KEC', {
      rating,
      streetIntro: `Every broker with a disclosed method values KEC on **P/E**, on FY28E or mid-2028 earnings, at ${Math.min(...stMults)}-${Math.max(...stMults)}x. We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker's multiple to our EPS for its year.`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'On the price it has commanded for five years KEC is very cheap; whether that price comes back depends on margin and debt, which have disappointed for four years',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from KEC's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). The trough rule is applied year by year: FY23 EPS (₹6.85) was below half the earlier high, so dates whose forward year was FY23 are left out (${FM.troughYears?.join(', ') || 'FY23'}); FY24 (₹13.49) stays. EPS was never a loss or near zero, so the turnaround rule does not apply.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on the EPS actually reported: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By forward year: FY23 ${n1(byFY(2023).med)}x (left out), FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x (on our estimates)`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Capital-goods set: trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${SET.map(rr).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers, from margin recovery (6.5% to 7.6%) and 10% revenue growth`, 'Growth is adequate, not a reason for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; KEC ${n1(trailPe)}x`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: above Kalpataru's and L&T's trailing multiples`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs our ${n1(V.ke)}% discount rate; {{F.roe.2|pct}} in FY29E`, 'Returns do not support a multiple above the peers\': a caution on the rule\'s result'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); capital-goods peer set per BHEL.ctx.js; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: `One-year-forward P/E: 30x for four years, ${n1(OWN26.med)}x since April 2026`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt including acceptances) gives ₹${n0(mv('ev').value)}: ${evMult}x is KEC's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the sector's ${pc1(sectorEv)} move; the stock is at ${n1(evNow)}x FY28E. It is lower than the P/E value because our forecast debt is higher than history's. The DCF is far lower (₹${n0(Math.round(mv('dcf').value / 10) * 10)}): the engine holds working capital at ${Math.round(F.owcPct)}% of revenue (FY26's level, acceptances counted as debt), so at a ${AS.dcf.fadeMarginTo}% long-run margin growth consumes almost all the cash. With working capital on new revenue at 137 days (the company's March 2026 figure) our replica gives ₹${n0(DCFALT.d137)}, and at 110 days (management's target) ₹${n0(DCFALT.d110)}, about today's price. The DCF says what the P/E does not: unless working capital comes down, KEC's growth creates little cash value.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js. All rows on our Sep-28E EPS of ₹' + n1(epsSep.base) } },
    { callout: `**Stock-specific de-rating flag: read the target with this in mind.** KEC's forward P/E was 28-36x for most of FY22-26 and has been ${n1(OWN26.min)}-${n1(OWN26.max)}x since April 2026; its trailing P/E is ${pc1(dr5.KEC)} against its own five-year median while the sector's is ${pc1(sector5)}. So the fall is KEC's own, not the sector's. Two readings are possible. (1) The old multiple was paid for forecasts that did not arrive: in FY22-26 the market paid 30x the EPS KEC actually delivered a year later because it expected growth that did not come (EPS was ₹22.0 in FY20, ₹21.4 in FY25 and ₹22.75 in FY26). On that reading 30x overstates what investors will pay for earnings they believe, and the post-April window (${ALT.w26}x, ₹${n0(altTp.w26)}) or the street's ${stMult}x (₹${n0(tpAt(stMult))}) is the better guide. (2) The market is extrapolating a war-hit half year. We publish the rule's result as the house method requires and do not adjust it by judgement. Every row above except Geojit's 11x still gives a BUY, so the rating is robust; the size of the upside is not. A reader who trusts only the post-de-rating evidence should take ₹${n0(altTp.w26)}-${n0(tpAt(stMult))} as the target range.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (the post-April-2026 median × the sector move over that window) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt incl. acceptances and leases at Mar-27 (shown as negative net cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}% (a blended cost of capital for a company funded half by debt), terminal growth ${AS.dcf.terminalGrowth}%` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Capital-goods and EPC peers at the ${ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'KEC' ? '**KEC International**' : shortName(p.symbol), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. All rows on Screener's basis, which counts bank charges as interest: KEC's margin is 7.1% and its P/E ${n1(trailPe)}x on the company's reported lines (Screener's P/E leaves out the FY26 labour-code provision). KEC is not part of the sector move.` } },
  ],
};
module.exports = { street, valuation };
