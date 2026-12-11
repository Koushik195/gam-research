// ACE report, part 5: street view and valuation (derivation, window flags, sensitivities, DCF, peers).
const X = require('./ACE.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNC, OWNW, OWNB, OWNP, FM, byFY, fwd27, P, dr5, med5, SET, CE, IND, XCL, sector5, sectorB, sectorP, sectorEv, subsets, k, kB, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, medTp, epsCagr, PEERS, epsRep, troughs, latest } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const EXC = D.peers.excluded;
const xk = v => (1 + v / 100).toFixed(3);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four Buys/Accumulates, median ₹${n0(medTp)}; P/E on FY28E`,
  blocks: [
    { p: `Four brokers had a standing, dated target on 30-Sep-2026, all positive: ICICI Direct Buy ₹1,510 (32x FY28E EPS, 21-Sep-2026, up from ₹1,320 at 28x in July with estimates unchanged), FundsIndia Buy ₹1,282 (30x FY28E, 10-Aug-2026), Pune E-Stock Broking Accumulate ₹1,232 (DCF, 22-Jul-2026) and Asit C. Mehta Buy ₹1,207 (25x FY28E EPS of ₹48.8, 22-Jul-2026). Median ₹${n0(medTp)}, ${up(medTp)} from the price. The common thesis: a volume recovery after the CEV-V transition, margin defended by price rises, defence and exports at 10-12% of FY27 revenue, and the KATO JV from FY28. Three of the four use P/E on FY28E; at 30-Sep the stock already traded at ${n1(price / F.eps[1])}x our FY28E EPS. ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, filings and price data to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const row = (label, deriv, key) => [label, deriv, `${ALT[key]}x`, n0(altTp[key]), up(altTp[key])];
const sensRows = [
  ['**Base: own median since 1-Apr-2021 × five-year move of the BHEL capital-goods set**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  row('Since 1-Apr-2023, after the FY23-24 earnings jump (1-Dec regime-break flag) × same-window move', `${n1(OWNB.med)}x × ${kB.toFixed(3)}`, 'postApr23'),
  row('Since 1-Apr-2024, after the re-rating (1-Dec regime-break flag) × same-window move', `${n1(OWNP.med)}x × ${xk(sectorP)}`, 'postApr24'),
  row('EPS before exceptional items × the base move', `${n1(OWNC.med)}x × ${k.toFixed(3)}`, 'core'),
  row('All weekly closes (not every 5th) × the base move', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, 'allWeekly'),
  row(`Capital-goods six plus Escorts Kubota and BEML (${pc1(subsets.withCE)})`, `${n1(OWN.med)}x × ${xk(subsets.withCE)}`, 'withCE'),
  row(`Capital-goods six plus KSB, Roto Pumps, Elgi (${pc1(subsets.withInd)})`, `${n1(OWN.med)}x × ${xk(subsets.withInd)}`, 'withInd'),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, 'noMove'),
  row('Asit C. Mehta\'s 25x on our Sep-28E EPS', '', 'acm25'),
  row('FundsIndia\'s 30x on our Sep-28E EPS', '', 'funds30'),
  row('ICICI Direct\'s 32x on our Sep-28E EPS', '', 'icici32'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a ${rating} on the house rule, with a window flag`,
  blocks: [
    ...streetBlocks('ACE', {
      rating,
      streetIntro: 'Three of the four brokers with standing targets value ACE on **P/E of FY28E** (25x, 30x, 32x); one uses a DCF. We use P/E on Sep-28E earnings (half FY28E, half FY29E). Net cash (~₹1,350 cr, ~9% of market value) earns the other income that is in EPS, so we add nothing for it.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'A dominant crane franchise in a cyclical market, at a cyclical-high multiple; treasury adds noise, KATO and defence are small',
      streetSource: 'ICICI Direct (icicidirect.com), FundsIndia blog, Pune E-Stock Broking and Asit C. Mehta (via valoremadvisors.com); Trendlyne report list',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021, adjust it by how far the peer set\'s P/E sits against its own five-year median, and nothing else (§7c). Growth, peers and returns are checks; the post-break windows and peer sub-sets are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid, every 5th weekly close, reported EPS): median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; house forwardMedian ${n1(FM.median)}x); by fiscal year of the date ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwd27)}x on ${ASOF_TXT} on our FY27E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Trough and turnaround test', `House trough rule: ${troughs.length ? troughs.join(', ') : 'no trough year'} (EPS ₹${n1(epsRep[2021])}, ₹${n1(epsRep[2022])}, ₹${n1(epsRep[2023])}, ₹${n1(epsRep[2024])} FY21-24, rising every year). The turnaround rule covers a break up from a loss or near-zero EPS; ACE's ROE was 15%+ throughout`, 'Window stays at Apr-2021'],
        ['3. Sector move (five-year)', `No usable listed crane maker (${XCL.map(s => shortName(s)).join(', ')} distorted), so the BHEL.ctx.js capital-goods set: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Regime break (1-Dec rule, flagged)', `Forward P/E 10-16x in FY22-23, 22x in FY24, 28-39x in FY25-26; since Apr-2023 ${n1(OWNB.med)}x × ${kB.toFixed(3)} = ${ALT.postApr23}x; since Apr-2024 ${n1(OWNP.med)}x × ${xk(sectorP)} = ${ALT.postApr24}x`, 'Sensitivities; base on the rule'],
        ['5. Growth (check)', `EPS +${n1((Math.pow(epsRep[2026] / epsRep[2022], 1 / 4) - 1) * 100)}% a year FY22-26 but +1.5% in FY26; we forecast ~${Math.round(epsCagr)}% a year FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth`],
        ['6. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; ACE ${n1(P.ACE.pe)}x`, 'In the lower half of the set'],
        ['7. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26, {{F.roe.1|pct}} in FY28E (diluted by cash), against a ${n1(V.ke)}% cost of equity`, 'A healthy spread'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); BHEL.ctx.js capital-goods set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is ACE's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}), a little above the P/E answer because net cash is added at full value. The DCF (₹${n0(dcfR)}) is lower: at a ${n1(V.ke)}% cost of equity, 5.5% terminal growth and a 15% margin, free cash flow supports about ${Math.round(dcfR / price * 100)}% of the price. Only the post-2023 windows and the brokers' 30-32x support the current price.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per deep.json and BHEL.ctx.js' } },
    { callout: `**Flags.** (1) **Regime break (1-Dec rule).** ACE's earnings and multiple both stepped up after FY23. The house median since Apr-2021 (${n1(OWN.med)}x) mixes 10-16x forward P/Es in FY22-23 with 28-39x in FY25-26. Since Apr-2023 the target would be ₹${n0(altTp.postApr23)} (${up(altTp.postApr23)}, a HOLD); since Apr-2024 ₹${n0(altTp.postApr24)} (${up(altTp.postApr24)}). We publish on the rule as written and flag the gap: it is the largest swing in this report. (2) **Why not the turnaround rule.** It starts the window at a break up from a loss or near-zero EPS; ACE's EPS was ₹7-9 with a 15%+ ROE in FY21-22. (3) **Peers.** No listed crane or construction-equipment maker is usable, so the move comes from the capital-goods set; adding Escorts Kubota and BEML does not change it. (4) **Street.** The brokers' 25-32x on our EPS gives ₹${n0(altTp.acm25)}-${n0(altTp.icici32)}. (5) **The cycle.** A 30x-plus multiple on peak-cycle margins is the risk the house median guards against; FY26 showed volumes can fall 19% in a year.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move, near the post-2023 level) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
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
    { exhibit: { type: 'table', title: 'Capital-goods, construction-equipment and industrial peers at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ACE' ? '**Action Construction Equipment**' : shortName(p.symbol), p.symbol === 'ACE' ? '–' : SET.includes(p.symbol) ? 'Base (capital goods)' : IND.includes(p.symbol) ? 'Industrial (sensitivity)' : 'Excluded (sensitivity)', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.pe > 0 ? n1(p.pe) : 'loss', med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (KSB: CY2025, December year-end). Excluded: ${XCL.map(s => `${shortName(s)} (${EXC[s]})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
