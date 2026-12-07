// Suzlon report, part 5: street view and valuation (turnaround-window derivation, sensitivities, DCF, peers).
const X = require('./SUZLON.ctx');
const { streetBlocks } = require('./valuation-blend');
const { SYM, D, F, V, A, n0, n1, n2, pc, pc1, rup, ASOF_TXT, price, b, OWN, OWNW, OWN23, OWN25, OWN12, OWNREP, OWNNRM, OWN21, byFY, fwdNow, trailPe, P, drB, med5, medB, SET, RE_SUB, sectorB, sector5, sectorEv, subsets, k, k5, kEv, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, medTp, nBuy, nHold, nSell, nNd, sd, epsCagr, PEERS, EXCLUDED, stMults, stMult, tpAt, shield, fwd, fwdRep } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100);
const nm = s => ({ SUZLON: 'Suzlon', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ABB: 'ABB India', SIEMENS: 'Siemens', POWERINDIA: 'Hitachi Energy India', 'GVT&D': 'GE Vernova T&D', SCHNEIDER: 'Schneider Electric Infra', BHEL: 'BHEL', KEC: 'KEC International', INOXWIND: 'Inox Wind', WAAREEENER: 'Waaree Energies', PREMIERENE: 'Premier Energies' }[s] || s);
const dcfV = Math.round(mv('dcf').value);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nHold} Hold, ${nNd} not reported; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `${rup(D.street.summary)} ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who / source'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rr = (dr, s) => `${nm(s)} ${pc1(dr[s])}`;
const sensRows = [
  ['**Base: own median since the 1-Apr-2024 break (EPS before one-offs) × same-window peer move (turnaround rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  [`Own median since Apr-2021 on reported EPS (house window; ${OWN21.trough.join(', ')} trough left out) × five-year move`, `${n1(OWN21.med)}x × ${k5.toFixed(3)}`, `${ALT.since21}x`, n0(altTp.since21), up(altTp.since21)],
  ['Base window on reported EPS (FY26 ₹2.33 incl. DTA credits)', `${n1(OWNREP.med)}x × ${k.toFixed(3)}`, `${ALT.reported}x`, n0(altTp.reported), up(altTp.reported)],
  ['Base window on full-tax EPS (25.17% on PBT before exceptional items)', `${n1(OWNNRM.med)}x × ${k.toFixed(3)}`, `${ALT.fullTax}x`, n0(altTp.fullTax), up(altTp.fullTax)],
  ['Break dated 1-Apr-2023 (forward FY25 at the new level) × same-window move', `${n1(OWN23.med)}x × ${(1 + subsets.w23 / 100).toFixed(3)}`, `${ALT.w23}x`, n0(altTp.w23), up(altTp.w23)],
  ['Window from 1-Apr-2025 × same-window move', `${n1(OWN25.med)}x × ${(1 + subsets.w25 / 100).toFixed(3)}`, `${ALT.w25}x`, n0(altTp.w25), up(altTp.w25)],
  ['Last 12 months (all weekly closes) × same-window move', `${n1(OWN12.med)}x × ${(1 + subsets.r12 / 100).toFixed(3)}`, `${ALT.r12}x`, n0(altTp.r12), up(altTp.r12)],
  ['Base window on every weekly close', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.weekly}x`, n0(altTp.weekly), up(altTp.weekly)],
  ['Peer move: electrical names only (CG Power, Thermax)', `${n1(OWN.med)}x × ${(1 + subsets.electricalB / 100).toFixed(3)}`, `${ALT.electrical}x`, n0(altTp.electrical), up(altTp.electrical)],
  ['Peer move: capital-goods names only', `${n1(OWN.med)}x × ${(1 + subsets.capgoodsB / 100).toFixed(3)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  ['Peer move incl. the excluded electrical names (ABB, Siemens, Hitachi, GE Vernova T&D, Schneider, BHEL, KEC)', `${n1(OWN.med)}x × ${(1 + subsets.withExclB / 100).toFixed(3)}`, `${ALT.withExcl}x`, n0(altTp.withExcl), up(altTp.withExcl)],
  ['**Peer move: RE-equipment names (Inox Wind since Apr-2024; Waaree, Premier since listing)**', `${n1(OWN.med)}x × ${(1 + subsets.reB / 100).toFixed(3)}`, `${ALT.reSub}x`, n0(altTp.reSub), up(altTp.reSub)],
  ['Peer move: Inox Wind only (loss-distorted, same window)', `${n1(OWN.med)}x × ${(1 + subsets.inoxB / 100).toFixed(3)}`, `${ALT.inox}x`, n0(altTp.inox), up(altTp.inox)],
  ['No sector move (own median only; = bull multiple)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`Street: median disclosed P/E (${Math.min(...stMults)}-${Math.max(...stMults)}x FY28E) on our Sep-28E EPS`, '', `${stMult}x`, n0(tpAt(stMult)), up(tpAt(stMult))],
];

const FW = fwd.filter(x => x[0] >= '2023-04-01'), FR = fwdRep.filter(x => x[0] >= '2023-04-01');
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the stock trades at the bottom of its post-turnaround range`,
  blocks: [
    ...streetBlocks(SYM, {
      rating,
      streetIntro: 'Brokers that disclose a method value Suzlon on **P/E of 28-30x FY28E EPS** (MOSL, DR Choksey, Systematix, Geojit; Nuvama on the turbine and forging business, plus a DCF of O&M) or **EV/EBITDA of 15x FY28E** (Anand Rathi). We use P/E on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating || 'n.r.', s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'Real turnaround, de-rated stock; margins and cash conversion must recover for the multiple to hold',
      streetSource: `${rup(D.street.src)}; n.r. = rating not reported`,
      derivationIntro: `Suzlon is a turnaround: EPS was a loss in FY20 and FY22, FY21 and FY23 profits came from restructuring gains, FY24 was the first clean profit (₹${n2(X.epsPre[2024])} before exceptional items), then ₹${n2(X.epsPre[2025])} (FY25) and ₹${n2(X.epsPre[2026])} (FY26) before deferred-tax credits. The trough rule removes only the FY24-forward dates, so the since-2021 median (${n1(OWN21.med)}x on reported EPS) includes dates priced at 2-4x FY23's gain-inflated EPS. Following the house turnaround rule we start the own window at the break, 1-Apr-2024 (the first date whose last full year, FY24, was profitable before exceptional items after the losses, and whose forward year, FY26, was at the new level; also the first full year after the group repaid its term debt), and pair it with the capital-goods peers' move over the same window. Per house practice the history uses EPS before one-offs (DTA recognition and exceptional items removed); reported and full-tax bases are sensitivities. Growth, peers and returns are checks only (§7c).`,
      derivation: [
        ['1. Its own history (from the break)', `One-year-forward P/E since 1-Apr-2024 (EPS before one-offs): median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By forward year: FY26 ${n1(byFY(2026).med)}x, FY27E ${n1(byFY(2027).med)}x, FY28E ${n1(byFY(2028).med)}x. Reported-EPS basis ${n1(OWNREP.med)}x; full-tax basis ${n1(OWNNRM.med)}x; since Apr-2021 (house) ${n1(OWN21.med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move (same window)', `Peers (BHEL.ctx.js set, widened under the thin-peer rule) vs their own median since 1-Apr-2024 on ${ASOF_TXT}: ${SET.map(s => rr(drB, s)).join(', ')}; median ${pc1(sectorB)}. Five-year move ${pc1(sector5)}. RE-equipment names: ${RE_SUB.map(s => rr(drB, s)).join(', ')}. Suzlon itself (trailing reported P/E): ${pc1(drB[SYM])}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E from ₹${n2(X.epsPre[2026])} before one-offs (PBT +${Math.round((Math.pow(F.pbt[2] / (A.pbt[b] - 70), 1 / 3) - 1) * 100)}% a year); street ~25%; Suzlon 2.0 targets 25%+ revenue growth`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: full, not stretched`],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${nm(s)} ${n1(P[s].pe)}x`).join(', ')}; Inox Wind ${n1(P.INOXWIND.pe)}x; Suzlon ${n1(P[SYM].pe)}x trailing reported, ${n1(fwdNow)}x our FY28E`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E, inside the peers' trailing range (${n1(Math.min(...SET.map(s => P[s].pe)))}-${n1(Math.max(...SET.map(s => P[s].pe)))}x)`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 (tax-credit-boosted); {{F.roe.1|pct}} in FY28E on our numbers vs a ${n1(V.ke)}% cost of equity`, 'Returns above the cost of equity support a premium multiple; they are falling as working capital grows'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); AR FY26 and calls (DTA); peer set at the top of BHEL.ctx.js; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since 1-Apr-2024 times the peers' EV/EBITDA move over the same window (${pc1(sectorEv)}); Anand Rathi uses 15x FY28E. The DCF is much lower (₹${dcfV}): at a ${n1(V.ke)}% discount rate, 5.5% terminal growth and a margin fading to ${X.AS.dcf.fadeMarginTo}%, cash flows support roughly today's price, and the tax-loss shield (outside the engine's DCF) adds ~₹${n1(shield.recognised)} a share for the recognised DTA and up to ~₹${n1(shield.unrecHi)} more if the unrecognised losses are used. The P/E target therefore assumes the market again pays a growth multiple close to its post-2024 median; the DCF says that multiple needs either faster growth for longer or higher margins than we model.`,
    }),
    { pair: [
      { type: 'line', title: `Forward P/E on EPS before one-offs: ${n1(OWN.med)}x median since Apr-2024; our ${peMult}x`, unit: 'Price ÷ next full-year EPS (x)', x: FW.map(x => x[0]), series: [{ name: 'Forward P/E', values: FW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWN.med, text: `Median since Apr-2024: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); EPS before DTA credits and exceptional items; GAM estimates FY27-28E. FY24-forward (trough) dates not shown.' },
      { type: 'line', title: 'The same on reported EPS: lower in FY25 because of the DTA credits', unit: 'Price ÷ next full-year reported EPS (x)', x: FR.map(x => x[0]), series: [{ name: 'Forward P/E (reported)', values: FR.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWNREP.med, text: `Median since Apr-2024: ${n1(OWNREP.med)}x` }], source: 'Screener.in prices and reported EPS; GAM estimates FY27-28E' },
    ] },
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Flags (turnaround window, EPS basis, peers).** (1) The own window holds the 2024 peak (₹83, ~${n1(byFY(2026).max)}x FY26 EPS before one-offs) and the 2026 lows (~${n1(byFY(2028).min)}x FY28E): the rule takes the median of both. (2) On reported EPS (DTA credits included) the same window gives ₹${n0(altTp.reported)}; the last 12 months give ₹${n0(altTp.r12)}; the plain since-2021 rule gives ₹${n0(altTp.since21)}. All are BUY. (3) The base sector move uses the capital-goods set (${pc1(sectorB)}), as the thin-peer rule requires; the closest listed names in renewable equipment have de-rated far more (Inox Wind ${pc1(drB.INOXWIND)}, Waaree ${pc1(drB.WAAREEENER)}, Premier ${pc1(drB.PREMIERENE)} since listing), and on that sub-set the rule gives ₹${n0(altTp.reSub)} (${up(altTp.reSub)}, HOLD). We publish on the rule and flag that the rating depends on which peers set the sector move.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own post-break median, no sector move) on Sep-28E EPS of ₹${n2(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n2(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile since the break × the sector move) on Sep-28E EPS of ₹${n2(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27 (incl. deposits under lien, after leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
      ['Memo: tax-loss shield not in the DCF (recognised DTA net of Q1FY27; unrecognised ₹3,000-3,500 cr), ₹ per share undiscounted', `${n1(shield.recognised)} + ${n1(shield.unrecLo)}-${n1(shield.unrecHi)}`],
    ], source: 'GAM Research; AR FY26; Q4FY26 call' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close (capital-goods set; RE-equipment names for reference)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median since Apr-24', 'vs that median', '5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === SYM ? '**Suzlon**' : `${nm(p.symbol)}${EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), ...(p.symbol === 'ABB' ? ['n.m.', 'n.m.', 'n.m.'] : [medB[p.symbol] ? n1(medB[p.symbol]) : '–', drB[p.symbol] == null ? '–' : pc1(drB[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–']), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; Waaree and Premier medians are since listing (2024); n.m. = not meaningful. Excluded from the sector move: ${Object.entries(EXCLUDED).map(([s, why]) => `${nm(s)} (${rup(why)})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
