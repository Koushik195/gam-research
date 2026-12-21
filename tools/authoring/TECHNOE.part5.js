// TECHNOE report, part 5: street view and valuation (own forward P/E on EPS before one-offs x sector move, regime-break flag,
// sensitivities, EV/EBITDA, street-form SOTP, DCF, peers).
const X = require('./TECHNOE.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, rup, ASOF, ASOF_TXT, price, b, FM, OWN, OWNREP, OWNC, OWNW, OWN24, OWNPRE, OWN12, OWN26, byFY, fwdNow, sepNow, trailPe, P, dr5, med5, SET, CONS, sector5, sectorEv, subsets, k5, k24, shortName, MULT, ALT, altTp, epsSep, EVS, EVS24, evMULT, evNow, mv, rating, ratingAt, ST, medTp, sd, epsCagr, PEERS, stMults, stMult, tpAt, SOTP, sotp, coreSep, core26, corePeNow, corePeSep, T0, dcCost, epsEx, fwd, fwdRep } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two 2026 notes, both Buy, median target ₹${n0(medTp)}, on 22-30x P/E`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes and company filings to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street.** Our multiple (${peMult}x Sep-28E) sits between the brokers' (22x FY28E and 30x FY27E); our EPS is lower than ICICI Direct's because we let treasury income fall as the cash is spent. On ICICI Direct's own 22x, our FY28E EPS gives ₹${n0(22 * F.eps[1])}; on Ajcon's 30x FY27E, ₹${n0(30 * F.eps[0])}. Coverage is thin: only two notes dated in 2026, one of them before the Q1FY27 results.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E since Apr-2021, EPS before one-offs × five-year capital-goods move**', `${n1(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('**Rule on reported EPS (one-offs left in)**', `${n1(OWNREP.med)}x × ${k5.toFixed(3)}`, ALT.rep, altTp.rep),
  row('EPS from continuing operations only (all wind profit removed; FY23 then a trough year)', `${n1(OWNC.med)}x × ${k5.toFixed(3)}`, ALT.cont, altTp.cont),
  row('Base, on every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('**Post-re-rating window: since Apr-2024 × same-window move (our bull multiple)**', `${n1(OWN24.med)}x × ${k24.toFixed(3)}`, ALT.w24, altTp.w24),
  row('**Pre-re-rating window: Apr-2021 to Mar-2024 × five-year move (our bear multiple)**', `${n1(OWNPRE.med)}x × ${k5.toFixed(3)}`, ALT.pre, altTp.pre),
  row('Last 12 months × same-window move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row('Since 1-Apr-2026 × same-window move', `${n1(OWN26.med)}x × ${kx(subsets.w26)}`, ALT.w26, altTp.w26),
  row('Construction set instead (L&T, Kalpataru, H.G. Infra, Ahluwalia, NCC)', `${n1(OWN.med)}x × ${kx(subsets.cons)}`, ALT.cons, altTp.cons),
  row('Capital-goods set without the two largest gainers (Cummins, CG Power)', `${n1(OWN.med)}x × ${kx(subsets.exTop)}`, ALT.exTop, altTp.exTop),
  row('No sector move', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row(`Street: median disclosed P/E (${Math.min(...stMults)}-${Math.max(...stMults)}x) on our Sep-28E EPS`, 'Two brokers', stMult, tpAt(stMult)),
];

const sotpRows = [
  ['Core business (EPC, smart meters; excl. treasury income and data centres)', `Sep-28E core earnings ₹${n0(coreSep)} cr × ${peMult}x`, n0(SOTP.core), n0(SOTP.core / F.shares)],
  ['Data centres', 'At invested cost to Mar-2026 (JM used 1.2x book)', n0(dcCost), n0(dcCost / F.shares)],
  ['Net treasury, Mar-2026', 'Cash, bank balances and investments less borrowings', n0(T0), n0(T0 / F.shares)],
  { hl: true, cells: ['**Sum of the parts**', '', `**${n0(SOTP.total)}**`, `**${n0(SOTP.ps)}**`] },
  ['Same, core at the street\'s ' + stMult + 'x', '', n0(sotp(stMult).total), n0(sotp(stMult).ps)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; on reported EPS it would be ${ALT.rep}x`,
  blocks: [
    ...streetBlocks('TECHNOE', {
      rating,
      streetIntro: `Both brokers with 2026 notes value Techno on **P/E** (Ajcon 30x FY27E; ICICI Direct 22x FY28E); the older JM Financial and Nuvama notes used a P/E on the core business plus data centres at book or on a DCF. We use P/E on Sep-28E earnings (half FY28E, half FY29E) as the target and show the sum-of-the-parts form as a cross-check.`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.year || '–', rup(s.thesis || '')]),
      ourThesis: 'A good contractor whose treasury income is being swapped for data-centre assets that earn little yet; fair value close to today\'s price',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from Techno's own history and adjust it for where the sector's valuation stands against its own history today. **One-offs:** reported EPS includes the FY23 wind-sale gain (₹54.1 cr after tax, 29% of FY23 profit) and late-payment surcharges in FY25-26, so the base uses EPS before them (PLAYBOOK one-off rule, KANSAINER and A18 practice); the reported-EPS median (${n1(OWNREP.med)}x, the house function's figure) is the first sensitivity row. No year is a trough on either basis (FY23 before the gain was ₹12.34, 51% of the FY22 high). EPS was never a loss or near zero, so the turnaround rule does not apply.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on EPS before one-offs: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x (our estimates). On reported EPS: ${n1(OWNREP.med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Capital-goods set (BHEL.ctx.js): trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${SET.map(rr).join(', ')}; median ${pc1(sector5)}. Techno itself: ${pc1(dr5.TECHNOE)}`, `${n1(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on revenue growth of ~18%: other income and depreciation absorb most of the operating growth`, `${peMult}x is a full multiple for 7% EPS growth; it relies on the EPC growth and data-centre option`],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Techno ${n1(trailPe)}x`, 'Inside the capital-goods range, above the EPC contractors (L&T, Kalpataru)'],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 (held down by the treasury) vs our ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY29E`, 'Returns at about the cost of capital: no case for a premium'],
      ],
      derivationSource: `Screener.in (prices, EPS, P/E history to ${ASOF_TXT}); AR FY23-26 (one-offs); capital-goods set per BHEL.ctx.js; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury) gives ₹${n0(mv('ev').value)}: ${evMult}x is Techno's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV net of treasury) times the sector's ${pc1(sectorEv)} move; the stock is at ${n1(evNow)}x FY28E. The DCF is far lower (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) because it charges every rupee of data-centre capex (₹{{F.capex.0|num}} cr in FY27E) and smart-meter working capital up front, while data centres earn little in the forecast years and fade only to a ${AS.dcf.fadeMarginTo}% group margin: on cash flow, the market is already paying for the data-centre plan to work.`,
    }),
    { pair: [
      { type: 'line', title: `Forward P/E before one-offs: ${n1(OWNPRE.med)}x before 2024, ${n1(OWN24.med)}x since`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), ASOF], series: [{ name: 'Before one-offs', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }, { name: 'Reported EPS', values: [...fwdRep.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true, color: '#8a8a8a' }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: peMult, text: `Target ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; realised EPS (before / including one-offs); GAM estimates for FY27-28E' },
      { type: 'hbar', title: `Rule-based targets range from ₹${n0(altTp.pre)} to ₹${n0(altTp.w24)}`, unit: `₹ per share; CMP ₹${n0(price)}`, x: ['Pre-2024 window', 'Reported EPS', 'Construction set', 'Base', 'Last 12 months', 'Post-2024 window'], series: [{ name: 'Target', values: [altTp.pre, altTp.rep, altTp.cons, V.tp, altTp.r12, altTp.w24], fmt: 'inr' }], labels: 'all', highlight: 'Base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js and NCC.ctx.js. All rows on our Sep-28E EPS of ₹' + n1(epsSep.base) } },
    { callout: `**Two flags on the multiple.** (1) **One-offs decide the rating.** On EPS before the wind-sale gain the rule gives ${peMult}x and a HOLD; on reported EPS ${ALT.rep}x and a SELL (₹${n0(altTp.rep)}). The difference is almost entirely FY23: the gain made FY23 EPS look like ₹17.36 when the business earned ~₹12.3, so the 2021-22 share price looks like 16x forward instead of 22.5x. We think the market was not paying for a one-off land-and-turbine sale and use the adjusted figure; GAM Research may prefer the rule as written. (2) **Regime break.** Techno re-rated from ${n1(OWNPRE.med)}x forward (2021-24) to ${n1(OWN24.med)}x (since Apr-2024) with the transmission cycle, the QIP and the data-centre plan. The full window blends both regimes; the post-break window gives ₹${n0(altTp.w24)} (our bull multiple) and the pre-break ₹${n0(altTp.pre)} (our bear multiple). Since April 2026 the stock has traded at ${n1(OWN26.min)}-${n1(OWN26.max)}x, close to our base.` },
    { exhibit: { type: 'table', title: 'Cross-check: the street\'s sum-of-the-parts form (₹ crore / ₹ per share)', head: ['Part', 'Basis', 'Value', 'Per share'], wide: [1], rows: sotpRows, source: `GAM Research. Core earnings = Sep-28E EBITDA less data-centre EBITDA (35% of data-centre revenue) less ~₹10 cr EPC depreciation and finance costs, taxed at ${AS.taxRate[1]}%. Today the market values the core business at ${n1(corePeNow)}x FY26 core earnings (₹${n0(core26)} cr) and ${n1(corePeSep)}x Sep-28E` } },
    { p: `The sum-of-the-parts is higher than the P/E target because it counts the March-2026 treasury at full value, while a P/E capitalises the ~5% it earns. Both are fair ways to look at it; the gap (₹${n0(SOTP.ps - V.tp)} a share) is roughly the value of the cash beyond what its income is worth at ${peMult}x. Since the cash is being spent on data centres, the P/E form, which values them through the earnings they produce, is the more conservative and the one we use.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (post-2024 window × same-window move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (pre-2024 window × five-year move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}% (no debt, so cost of equity = cost of capital), terminal growth ${AS.dcf.terminalGrowth}%` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Capital-goods and construction peers at the ${ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'TECHNOE' ? '**Techno Electric**' : shortName(p.symbol) + (CONS.includes(p.symbol) && !SET.includes(p.symbol) ? ' (construction set)' : ''), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Techno is not part of the sector move; its trailing P/E here is Screener's (reported TTM EPS).` } },
  ],
};
module.exports = { street, valuation };
