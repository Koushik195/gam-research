// Triveni Turbine report, part 5: street view and valuation (derivation, window and subset sensitivities, DCF, peers).
const X = require('./TRITURBINE.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNC, OWNW, OWNP, OWNPRE, byFY, fwdNow, trailPe, P, dr5, drP, med5, SET, sector5, sectorP, sectorEv, subsets, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, medTpPost, nBuy, nHold, nSell, epsCagr, PEERS, EE_EXCLUDED } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `A thin street: ${nBuy} positive, ${nHold} hold; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `We found ${latest.length} brokers with a note before 30-Sep-2026: ${nBuy} positive (MOSL, Geojit, Sharekhan) and ${nHold} hold (PL), none negative. Targets run from ₹${n0(Math.min(...latest.map(s => s.tp)))} to ₹${n0(Math.max(...latest.map(s => s.tp)))}; the median is ₹${n0(medTp)}, and ₹${n0(medTpPost)} for the two notes published after Q1FY27 (MOSL ₹680, PL ₹615; both cut). Both post-Q1 notes use P/E: MOSL 40x two-year-forward (Sep-28E) EPS, PL 38x Mar-28E. Geojit (Jun-2026) and Sharekhan (Apr-2026) predate Q1FY27 and do not disclose a method in the sources we hold. By 30-Sep the price (₹${n0(price)}) was below every target. ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  ['**Base: house forward-P/E median since Apr-2021 × five-year peer move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['EPS before one-offs (GE gain, VRS, labour codes), same grid (§4 check)', `${n1(OWNC.med)}x × ${k.toFixed(3)}`, `${ALT.core}x`, n0(altTp.core), up(altTp.core)],
  ['Every weekly close instead of every fifth', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.allWeekly}x`, n0(altTp.allWeekly), up(altTp.allWeekly)],
  ['**Post-break window: since Apr-2023 × same-window peer move (1-Dec rule: sensitivity, flagged)**', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  ['Pre-break window only (Apr-2021 to Mar-2023) × five-year move', `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, `${ALT.preBreak}x`, n0(altTp.preBreak), up(altTp.preBreak)],
  [`Peers without the two re-rated names (CG Power, Cummins): ${pc1(subsets.exCgCummins)}`, `${n1(OWN.med)}x × ${(1 + subsets.exCgCummins / 100).toFixed(3)}`, `${ALT.exCgCummins}x`, n0(altTp.exCgCummins), up(altTp.exCgCummins)],
  [`Product-company peers only (Thermax, Cummins, CG Power): ${pc1(subsets.productCos)}`, `${n1(OWN.med)}x × ${(1 + subsets.productCos / 100).toFixed(3)}`, `${ALT.productCos}x`, n0(altTp.productCos), up(altTp.productCos)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Street multiples on our EPS: 38x (PL) / 40x (MOSL)', '', '38x / 40x', `${n0(X.tpAt(38))} / ${n0(X.tpAt(40))}`, `${up(X.tpAt(38))} / ${up(X.tpAt(40))}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a BUY by one point, and the window matters`,
  blocks: [
    ...streetBlocks('TRITURBINE', {
      rating,
      streetIntro: 'Brokers value Triveni Turbine on **P/E**: MOSL 40x two-year-forward (Sep-28E) EPS, PL 38x Mar-28E EPS; Geojit used 40x FY27E in Feb-2025. We use P/E on Sep-28E EPS (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '') + (s.caveat ? ` [${s.caveat}]` : '')]),
      ourThesis: 'Margins recover as NTPC ends and the mix shifts; orders must re-accelerate; we pay the stock\'s own multiple plus the sector move',
      streetSource: 'Broker notes and press reports to 30-Sep-2026 (PL report, MOSL via investmentguruindia/DSIJ, Trendlyne, BusinessToday 13-Apr-2026); n.d. = method not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since Apr-2021 on the house grid (forwardMedian), adjust it by how far the capital-goods peers\' P/E sits against their own five-year medians at 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; other windows are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by forward year ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, `Starting point: ${n1(OWN.med)}x`],
        ['2. One-offs', `FY22's ₹198 cr GE settlement gain (~₹4.6 a share) only enters through the trough test (forward years in the window are FY23 on); FY26's ₹16 cr charge is ~₹0.4 a share. On EPS before one-offs the median is ${n1(OWNC.med)}x`, 'No change'],
        ['3. Regime break (1-Dec rule)', `Median ${n1(OWNPRE.med)}x before Apr-2023 and ${n1(OWNP.med)}x since; the rule keeps the whole window, the post-break window is a sensitivity (₹${n0(altTp.postBreak)})`, 'Flagged'],
        ['4. Sector move (five-year)', `Peers (BHEL.ctx.js set, Triveni excluded) vs their own five-year median P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector5)}. Triveni itself ${pc1(dr5.TRITURBINE)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['5. Growth (check)', `EPS ₹${n1(A.eps[b])} in FY26 (₹11.24 in FY25); we forecast ~${Math.round(epsCagr)}% a year to FY29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: full`],
        ['6. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Triveni ${n1(P.TRITURBINE.pe)}x (Screener) / ${n1(trailPe)}x (our quarters)`, 'Mid-pack'],
        ['7. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.1|pct}} in FY28E against a ${n1(V.ke)}% cost of equity`, 'Returns well above the cost of equity'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); annual reports (one-offs); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury) gives ₹${n0(mv('ev').value)}: ${evMult}x is Triveni's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}). The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower: at a ${n1(V.ke)}% cost of equity, 6% terminal growth and a ~21% margin held flat, the cash flows support ~${Math.round(mv('dcf').value / price * 100)}% of the price. As for most Indian capital-goods stocks, the price rests on a growth multiple that cash flows we can see do not yet justify.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Rating flag (1-Dec regime-break rule).** The base gives {{dcf.upside|chg}}, one point above the 15% BUY line, and the multiple depends on the window. Triveni's forward P/E was ~28x in FY22-23 and ${n1(OWNP.med)}x (median) after the 2023-24 re-rating: the post-break window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}), the pre-break window ${ALT.preBreak}x and ₹${n0(altTp.preBreak)} (${up(altTp.preBreak)}, SELL). We publish on the rule; the honest reading is "BUY at the margin": the target needs order intake to re-accelerate in H2FY27.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'TRITURBINE' ? '**Triveni Turbine**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; set per BHEL.ctx.js. Excluded: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${s} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
