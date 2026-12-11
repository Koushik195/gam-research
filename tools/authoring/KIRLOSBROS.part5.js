// Kirloskar Brothers report, part 5: street view and valuation (derivation, window flags, sensitivities, DCF, peers).
const X = require('./KIRLOSBROS.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNR, OWNW, OWNB, OWNP, FM, byFY, fwd27, P, dr5, med5, SET, NAT, EE_SET, COMP, XCL, sector5, sectorB, sectorP, sectorEv, subsets, k, kB, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, medTp, epsCagr, PEERS, epsCore, coreTroughs } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const EXC = D.peers.excluded;
const axisEps = Math.round(2330 / 25);
const xk = v => (1 + v / 100).toFixed(3);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one broker, Buy, ₹${n0(medTp)}; P/E`,
  blocks: [
    { p: `Coverage is thin. Only Axis Securities had a standing, dated target on 30-Sep-2026: Buy, ₹2,330, reiterated on 18-May-2026 after Q4FY26 (first set in Aug-2025). Its Nov-2025 note says "We value the stock at 25x Sept'27E EPS", citing the order book (₹3,564 cr then), demand in small pumps and industry, and cost optimisation. 25x on ₹2,330 implies Sep-27E EPS of ~₹${axisEps}, far above our ₹${n1((F.eps[0] + F.eps[1]) / 2)} and above any level KBL has reported; we could not read the note's estimates, so we treat the method (P/E) as the street's and the multiple as unverified. ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, filings and price data to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const row = (label, deriv, key) => [label, deriv, `${ALT[key]}x`, n0(altTp[key]), up(altTp[key])];
const sensRows = [
  ['**Base: own median since 1-Apr-2021 (EPS before exceptionals) × five-year move of the pump + capital-goods set**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  row('Since 1-Apr-2023, after the FY23 earnings jump (1-Dec regime-break flag) × same-window move', `${n1(OWNB.med)}x × ${kB.toFixed(3)}`, 'postApr23'),
  row('Since 1-Apr-2024, after the re-rating (1-Dec regime-break flag) × same-window move', `${n1(OWNP.med)}x × ${xk(sectorP)}`, 'postApr24'),
  row('Reported EPS (house forwardMedian) × the base move', `${n1(OWNR.med)}x × ${k.toFixed(3)}`, 'reported'),
  row('All weekly closes (not every 5th) × the base move', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, 'allWeekly'),
  row(`Pump makers only (KSB, Roto Pumps, ${pc1(subsets.pumps)})`, `${n1(OWN.med)}x × ${xk(subsets.pumps)}`, 'pumps'),
  row(`Capital-goods six only (BHEL.ctx.js set, ${pc1(subsets.capgoods)})`, `${n1(OWN.med)}x × ${xk(subsets.capgoods)}`, 'capgoods'),
  row(`Base plus the compressor makers in ELGIEQUIP's set (${pc1(subsets.withComp)})`, `${n1(OWN.med)}x × ${xk(subsets.withComp)}`, 'withComp'),
  row(`Base plus WPIL and Shakti Pumps (${pc1(subsets.withXcl)})`, `${n1(OWN.med)}x × ${xk(subsets.withXcl)}`, 'withXcl'),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, 'noMove'),
  row('Axis Securities\' 25x on our Sep-28E EPS', '', 'axis25'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a ${rating} on the house rule, with a window flag`,
  blocks: [
    ...streetBlocks('KIRLOSBROS', {
      rating,
      streetIntro: 'The one broker with a standing target values KBL on **P/E** (Axis Securities, 25x Sep-27E in its Nov-2025 note). We use P/E on Sep-28E earnings (half FY28E, half FY29E). Net cash (~₹900 cr, ~6% of market value) earns interest that is in EPS, so we add nothing for it.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'India\'s broadest pump franchise after a margin turnaround, priced for its best years; overseas volatility and a family feud',
      streetSource: 'Trendlyne (Axis Securities, 18-May-2026); Investment Guru India syndication of the Axis notes (Aug and Nov-2025)',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021, adjust it by how far the peer set\'s P/E sits against its own five-year median, and nothing else (§7c). Growth, peers and returns are checks; the post-FY23 windows and peer sub-sets are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid, every 5th weekly close) on EPS before exceptionals: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x); house forwardMedian on reported EPS ${n1(FM.median)}x; by fiscal year of the date ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwd27)}x on ${ASOF_TXT} on our FY27E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Trough and turnaround test', `House trough rule: no trough year (${coreTroughs.length ? coreTroughs.join(', ') : 'none'}; FY22 EPS ₹${n1(epsCore[2022])} was above half of FY21's ₹${n1(epsCore[2021])}). EPS then rose to ₹${n1(epsCore[2023])}, ₹${n1(epsCore[2024])} and ₹${n1(epsCore[2025])} on a margin turnaround, but the turnaround rule covers a break up from a loss or near-zero EPS, and FY22 was a dip from a normal level (HBLENGINE precedent, FY22-23 EPS ₹3.4-3.6)`, 'Window stays at Apr-2021'],
        ['3. Sector move (five-year)', `Pump + capital-goods set vs own five-year median P/E on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Regime break (1-Dec rule, flagged)', `Forward P/E 6-13x in FY22-23, ~17x in FY24, 29-37x since; since Apr-2023 ${n1(OWNB.med)}x × ${kB.toFixed(3)} = ${ALT.postApr23}x; since Apr-2024 ${n1(OWNP.med)}x × ${xk(sectorP)} = ${ALT.postApr24}x`, 'Sensitivities; base on the rule'],
        ['5. Growth (check)', `EPS before exceptionals +${n1((Math.pow(epsCore[2026] / epsCore[2023], 1 / 3) - 1) * 100)}% a year FY23-26; we forecast ~${Math.round(epsCagr)}% a year FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth`],
        ['6. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Kirloskar Brothers ${n1(P.KIRLOSBROS.pe)}x`, 'Below most peers; KBL\'s own history is lower'],
        ['7. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26, {{F.roe.1|pct}} in FY28E, against a ${n1(V.ke)}% cost of equity`, 'A healthy spread'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}; KSB on its December year); BHEL.ctx.js capital-goods set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is KBL's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}), in line with the P/E answer. The DCF (₹${n0(dcfR)}) agrees: at a ${n1(V.ke)}% cost of equity, 5.5% terminal growth and a margin that settles at 14%, free cash flow supports only about ${Math.round(dcfR / price * 100)}% of the price. Only the post-FY23 multiples (rows below) support the current price.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per deep.json and BHEL.ctx.js' } },
    { callout: `**Flags.** (1) **Regime break (1-Dec rule).** KBL's earnings and multiple both stepped up after FY23. The house median since Apr-2021 (${n1(OWN.med)}x) mixes 6-13x forward P/Es in FY22-23, when the market did not foresee the turnaround, with 29-37x since FY25. Since Apr-2023 the median is ${n1(OWNB.med)}x and the target ₹${n0(altTp.postApr23)} (${up(altTp.postApr23)}, a BUY); since Apr-2024 ₹${n0(altTp.postApr24)} (${up(altTp.postApr24)}). We publish on the rule as written and flag the gap: it is the largest swing in this report. (2) **Why not the turnaround rule.** It starts the window at a break up from a loss or near-zero EPS; FY22's ₹11.9 followed FY21's ₹20.3, a dip, as HBLENGINE's ₹3.4-3.6 was judged. (3) **Peers.** Only two pump makers are usable, so the set is widened to capital goods; pumps alone give ₹${n0(altTp.pumps)}, the capital-goods six ₹${n0(altTp.capgoods)}. (4) **Street.** Axis's 25x on our EPS gives ₹${n0(altTp.axis25)} (${up(altTp.axis25)}). Every five-year-window row is a SELL; only the post-FY23 windows are BUYs.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move, close to the post-FY23 level) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move, the FY22-23 level) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Pump, capital-goods and compressor peers at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'KIRLOSBROS' ? '**Kirloskar Brothers**' : shortName(p.symbol), p.symbol === 'KIRLOSBROS' ? '–' : NAT.includes(p.symbol) ? 'Base (pumps)' : EE_SET.includes(p.symbol) ? 'Base (capital goods)' : COMP.includes(p.symbol) ? 'Compressors (sensitivity)' : 'Excluded', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (KSB: CY2025, December year-end). Excluded: ${XCL.map(s => `${shortName(s)} (${EXC[s]})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
