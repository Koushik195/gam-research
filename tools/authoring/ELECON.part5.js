// Elecon Engineering report, part 5: street view and valuation (derivation, window flags, sensitivities, DCF, peers).
const X = require('./ELECON.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FROM, OWN, OWNR, OWNW, OWNB, OWNP, FM, byFY, fwd27, P, dr5, med5, SET, NAT, EE_SET, GEARS, XTRA, XCL, sector5, sectorB, sectorP, sectorEv, subsets, k, kB, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, nBuy, nHold, epsCagr, PEERS, epsCore, coreTroughs } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const EXC = D.peers.excluded;
const xk = v => (1 + v / 100).toFixed(3);
const { ratingFor } = require('../../src/ratings');
const sensAll = [V.tp, ...Object.values(altTp)], sensHold = sensAll.filter(t => ratingFor((t / price - 1) * 100) === 'HOLD'); // how many rows keep the rating
const medPow = X.medOf(ST.filter(s => s.tp && !/^Axis Securities$/.test(s.broker)).map(s => s.tp)); // street median with Axis at its Sep-2026 note
const impl = s => s.multiple && /^\d+x$/.test(s.multiple) ? n1(s.tp / parseFloat(s.multiple)) : '–';

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nHold} neutral; median target ₹${n0(medTp)}; P/E wherever a method is disclosed`,
  blocks: [
    { p: `Four brokers had standing, dated fundamental targets on 30-Sep-2026: Axis Securities (Buy, ₹635, 22x FY28E EPS, reiterated 22-Jun-2026), Emkay Global (Add, ₹550, 25x FY28E, 14-Jul-2026, downgraded from Buy ₹600 on the FY27 guidance), Sushil Finance (Buy, ₹679, 33x FY28E, 18-24 month horizon, 15-Jul-2026) and Keynote Capitals (Neutral, ₹522, 16-Jul-2026, down from Buy). Median ₹${n0(medTp)}. The targets imply FY28E EPS of ₹${latest.filter(s => /^\d+x$/.test(s.multiple || '')).map(s => `${impl(s)} (${s.broker.split(' ')[0]})`).join(', ')}, against our ₹${n1(F.eps[1])}: the gap is mostly the margin. Axis also published a 6-9 month "Pick of the Week" on 26-Sep-2026 at ₹505 whose stated 22x does not reconcile with its own EPS; we show it but keep Axis's 12-month ₹635. That ₹635 rests on June estimates (FY28E EPS ₹28.7) which the September note already trims to ₹26.6; with ₹505 instead, the street median would be ₹${n0(medPow)}. ${D.street.technical} ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, filings and price data to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const row = (label, deriv, key) => [label, deriv, `${ALT[key]}x`, n0(altTp[key]), up(altTp[key])];
const sensRows = [
  ['**Base: own median since 1-Apr-2021 (EPS before one-offs) × five-year move of the ELGIEQUIP industrial-machinery set**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  row('Since 1-Apr-2023, after the re-rating began (1-Dec regime-break flag) × same-window move', `${n1(OWNB.med)}x × ${kB.toFixed(3)}`, 'postApr23'),
  row('Since 1-Apr-2024 (1-Dec regime-break flag) × same-window move', `${n1(OWNP.med)}x × ${xk(sectorP)}`, 'postApr24'),
  row('Reported EPS (house forwardMedian) × the base move', `${n1(OWNR.med)}x × ${k.toFixed(3)}`, 'reported'),
  row('All weekly closes (not every 5th) × the base move', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, 'allWeekly'),
  row(`Gears / power transmission only (Shanthi Gears, Timken India; ${pc1(subsets.gears)})`, `${n1(OWN.med)}x × ${xk(subsets.gears)}`, 'gears'),
  row(`Compressor makers only (${pc1(subsets.compressors)})`, `${n1(OWN.med)}x × ${xk(subsets.compressors)}`, 'compressors'),
  row(`Capital-goods six only (BHEL.ctx.js set, ${pc1(subsets.capgoods)})`, `${n1(OWN.med)}x × ${xk(subsets.capgoods)}`, 'capgoods'),
  row(`Base plus Shanthi Gears and Elgi Equipments (${pc1(subsets.plus)})`, `${n1(OWN.med)}x × ${xk(subsets.plus)}`, 'plus'),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, 'noMove'),
  row('Axis Securities\' 22x on our Sep-28E EPS', '', 'axis22'),
  row('Emkay\'s 25x on our Sep-28E EPS', '', 'emkay25'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a ${rating}, with a window flag`,
  blocks: [
    ...streetBlocks('ELECON', {
      rating,
      streetIntro: 'Every broker with a disclosed method values Elecon on **P/E on FY28E EPS** (Axis 22x, Emkay 25x, Sushil 33x). We use P/E on Sep-28E earnings (half FY28E, half FY29E). Net cash (~₹700 cr, ~7% of market value, including the Eimco stake) earns interest that is in EPS, so we add nothing for it.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'India\'s gear leader with a record order book after a real turnaround; the margin, not the demand, is the question',
      streetSource: 'Axis Securities (22-Jun and 26-Sep-2026), Emkay (14-Jul-2026), Sushil Finance (15-Jul-2026), Keynote Capitals via Trendlyne (16-Jul-2026)',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021, adjust it by how far the peer set\'s P/E sits against its own five-year median, and nothing else (§7c). Growth, peers and returns are checks; the post-FY23 windows and peer sub-sets are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid, every 5th weekly close) on EPS before one-offs: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x); house forwardMedian on reported EPS ${n1(FM.median)}x; by fiscal year of the date ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(X.fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Trough and turnaround test', `House trough rule: ${coreTroughs.length ? 'trough years ' + coreTroughs.join(', ') : 'no trough year'}. Forward EPS inside the window starts at FY23's ₹${n1(epsCore[2023])} and never falls below it; FY21's ₹${n1(epsCore[2021])} (outside the window's forward years) was Elecon's normal FY15-21 level, not a loss or near-zero collapse, so the 24-Nov turnaround rule does not apply (KIRLOSBROS / HBLENGINE precedent)`, 'Window stays at Apr-2021'],
        ['3. Sector move (five-year)', `ELGIEQUIP industrial-machinery set vs own five-year median P/E on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Regime break (1-Dec rule, flagged)', `Forward P/E ${n1(byFY(2022).med)}x in FY22 and ${n1(byFY(2023).med)}x in FY23, ${n1(byFY(2024).med)}x in FY24, 34-39x in FY25-26; since Apr-2023 ${n1(OWNB.med)}x × ${kB.toFixed(3)} = ${ALT.postApr23}x; since Apr-2024 ${n1(OWNP.med)}x × ${xk(sectorP)} = ${ALT.postApr24}x`, 'Sensitivities; base on the rule'],
        ['5. Growth (check)', `EPS before one-offs +${n1((Math.pow(epsCore[2026] / epsCore[2023], 1 / 3) - 1) * 100)}% a year FY23-26; we forecast ~${Math.round(epsCagr)}% a year FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth`],
        ['6. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Shanthi Gears ${n1(P.SHANTIGEAR.pe)}x; Elecon ${n1(P.ELECON.pe)}x on Screener's trailing EPS, ${n1(X.trailPeCore)}x on EPS before the goodwill write-off`, 'Below five of the eight peers'],
        ['7. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26, {{F.roe.1|pct}} in FY28E, against a ${n1(V.ke)}% cost of equity`, 'A modest spread, diluted by idle cash'],
      ],
      history: { field: 'eps', from: FROM, median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: 'One-year-forward P/E since Apr-2021: the market re-rated Elecon in FY24', yearStep: 1 },
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); ELGIEQUIP.ctx.js and BHEL.ctx.js peer sets; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is Elecon's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}), a little above the P/E answer because net cash is added explicitly. The DCF (₹${n0(dcfR)}) is lower: at a ${n1(V.ke)}% cost of equity, 5.5% terminal growth and a margin that settles at 22%, free cash flow supports about ${Math.round(dcfR / price * 100)}% of the price. The street's multiples (22-33x) and the post-FY23 windows support more.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per deep.json, ELGIEQUIP.ctx.js and BHEL.ctx.js' } },
    { callout: `**Flags.** (1) **Regime break (1-Dec rule).** Elecon re-rated with its turnaround: forward P/E ${n1(byFY(2022).med)}x in FY22 and ${n1(byFY(2023).med)}x in FY23, when the market did not yet believe it, then 34-39x in FY25-26. The house median since Apr-2021 (${n1(OWN.med)}x) mixes both. Since Apr-2023 the median is ${n1(OWNB.med)}x and the target ₹${n0(altTp.postApr23)} (${up(altTp.postApr23)}, a BUY); since Apr-2024 ₹${n0(altTp.postApr24)} (${up(altTp.postApr24)}). We publish on the rule and flag the gap. (2) **Why not the turnaround rule.** It restarts the window at a break up from a loss or near-zero EPS inside the window; Elecon's forward EPS inside the window never went below ₹10.6. (3) **Peers.** We match ELGIEQUIP's set; the gear / power-transmission pair (Shanthi Gears, Timken) trades well above its medians and would give ₹${n0(altTp.gears)}, but two names (one ~₹4,500 cr) are too thin to set the base. (4) **Street.** Emkay's 25x on our EPS gives ₹${n0(altTp.emkay25)}; Axis's 22x ₹${n0(altTp.axis22)}. ${sensHold.length} of the ${sensAll.length} rows give ₹${n0(Math.min(...sensHold))}-${n0(Math.max(...sensHold))}, a HOLD; the exceptions are the two post-re-rating windows and the gear pair, all BUYs.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move, the FY25-26 level) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move, the FY22-23 level before the re-rating) on Sep-28E EPS of ₹${n1(epsSep.bear)}. The rule makes this a harsh case: it needs the whole re-rating to reverse. The DCF on the same bear forecasts gives {{scen.bear.dcfTp|inr}}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Industrial-machinery, capital-goods and gear peers at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ELECON' ? '**Elecon Engineering**' : shortName(p.symbol), p.symbol === 'ELECON' ? '–' : NAT.includes(p.symbol) ? 'Base (compressors)' : EE_SET.includes(p.symbol) ? 'Base (capital goods)' : GEARS.includes(p.symbol) ? 'Gears / PT (sensitivity)' : XTRA.includes(p.symbol) ? 'Sensitivity' : 'Excluded', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Excluded: ${XCL.map(s => `${shortName(s)} (${EXC[s]})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
