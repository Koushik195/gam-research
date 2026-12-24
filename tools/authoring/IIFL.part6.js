// IIFL Finance report, part 6: valuation (street table, multiple derivation, forward P/B chart, SOTP and raise
// cross-checks, scenarios, sensitivities, peers). Risks, glossary and statement notes are in part6b.
const X = require('./IIFL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB23, PBpost, PB21N, PE21, fwdPbNow, trailPb, PEERS, P, DR_SYMS, DR_PE_SYMS, sectorPbDr, sectorPeDr, goldPbDr, shortName, pbRaw, rating, ST, shortDate, minDate, fwdPb, SENS, sotpPs, sotpMult, RAISED, RAISE } = X;

const drTxt = (s, k = 'pbVs') => `${shortName(s)} ${pc(P[s][k])}`;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const bookAtTarget = (F.bvps[0] + F.bvps[1]) / 2, multAtTarget = V.tp / bookAtTarget;
const tpAt = m => Math.round(m * bvSep28 / 10) * 10;
const f1 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n1(v)), f2 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n2(v));
const PBM = AS.valuation.blend.methods[0].multiple;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the street's sum of the parts needs the "IIFL discount" to close`,
  blocks: [
    ...streetBlocks('IIFL', {
      rating, noOurEps: true,
      streetIntro: 'The one broker whose method we could see, Motilal Oswal, values IIFL on **price to book value (P/B)**, entity by entity (a sum of the parts). P/B is the usual yardstick for a lender. We use P/B on consolidated book attributable to IIFL shareholders, on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), and show the street\'s sum of the parts as a cross-check.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Gold-led recovery is real and in the price; parent capital and regulatory history cap the multiple',
      streetSource: 'Motilal Oswal (23-Jul-2026, company update); HSBC via a ScanX report (1-Apr-2026; secondary source, note not seen). n.d. = not disclosed in the sources we saw',
      derivationIntro: `House rule: we start from the stock's own one-year-forward P/B since April 2021 and adjust it for how far listed lenders had re-rated or de-rated against their own five-year medians by ${ASOF_TXT}. No growth or regime factor goes into the base. Peers, the street and the sum of the parts are checks.`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next full-year book): median ${PB21.med.toFixed(1)}x since Apr-2021 (25th-75th percentile ${PB21.p25.toFixed(1)}-${PB21.p75.toFixed(1)}x; low ${PB21.min.toFixed(1)}x in ${shortDate(minDate(fwdPb, '2021-04-01', PB21.min))}, high ${PB21.max.toFixed(1)}x in ${shortDate(minDate(fwdPb, '2021-04-01', PB21.max))}); ${PB23.med.toFixed(1)}x since Apr-2023; ${PBpost.med.toFixed(1)}x since the embargo was lifted (Oct-2024 on); ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${PB21.med.toFixed(1)}x`],
        ['2. Sector move', `Trailing P/B vs five-year median on ${ASOF_TXT}, lender peers excluding IIFL: ${DR_SYMS.map(s => drTxt(s)).join(', ')} (median ${pc(sectorPbDr)}). HDB Financial and Bajaj Housing Finance have no five-year history. IIFL itself ${pc(P.IIFL.pbVs)}`, `${PB21.med.toFixed(1)}x × ${(1 + sectorPbDr / 100).toFixed(3)} = ${n2(pbRaw)}x ≈ **${pbMult}x Sep-28E book**`],
        ['3. Rights issue (2024)', `The 2024 rights issue (~US$152 mn, ~1 share for 9) added shares and book at once; restating pre-issue prices for the new shares and proceeds gives a median of ${PB21N.med.toFixed(1)}x`, `Same answer: ${SENS.neutral}x`],
        ['4. Peers', `Trailing P/B: Muthoot ${n1(P.MUTHOOTFIN.pb)}x (FY26 ROE ${n1(P.MUTHOOTFIN.roe)}%), Manappuram ${n1(P.MANAPPURAM.pb)}x (${n1(P.MANAPPURAM.roe)}%), Cholamandalam ${n1(P.CHOLAFIN.pb)}x (${n1(P.CHOLAFIN.roe)}%), Shriram ${n1(P.SHRIRAMFIN.pb)}x (${n1(P.SHRIRAMFIN.roe)}%), L&T Finance ${n1(P.LTF.pb)}x; IIFL ${n1(trailPb)}x on FY26 book (ROE ${n1(P.IIFL.roe)}%, a recovery year)`, `${pbMult}x Sep-28E = ${n2(multAtTarget)}x book at the target date: at the low end of the gold and diversified lenders, consistent with its record`],
        ['5. Returns', `ROE ~18.5-19.5% (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B = (${AS.valuation.sustainableRoe} − ${AS.valuation.g}) ÷ (${n1(V.ke)} − ${AS.valuation.g}) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'Fundamentals support a little more than the rule; the market\'s history says less'],
        ['6. Street', `Motilal Oswal's sum of the parts (1.6x / 1.5x / 1.0x) is ~${n2(sotpMult)}x attributable book; on our Sep-28E book it is worth ₹${n0(sotpPs)}`, `Our ${pbMult}x is ~${Math.round((1 - pbMult / sotpMult) * 100)}% below the street's implied multiple`],
      ],
      derivationSource: `Screener.in (P/B history to ${ASOF_TXT}), Motilal Oswal (23-Jul-2026), GAM Research. The forward series uses next-full-year book (6-18 months ahead); applying the multiple to Sep-28E book is consistent with its average horizon.`,
      history: { field: 'bvps', from: '2019-04-01', median: PB21.med, label: `Median since 2021: ${PB21.med.toFixed(1)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: ${PE21.med.toFixed(1)}x median forward P/E since 2021 with FY25 left out × peers ${pc(sectorPeDr)}, Manappuram and Poonawalla left out as trough-distorted) gives ₹${n0(peV)}. Justified P/B gives ₹${n0(jpbV)} and residual income ₹${n0(riV)}: both above the target because they take our 18-19% ROE at face value, while the market has never paid more than ${PB21.max.toFixed(1)}x forward book for this company since 2021. The sum of the parts gives ₹${n0(sotpPs)}. With gold peers only (Muthoot, Manappuram: ${pc(goldPbDr)} vs their medians) the rule would give ${SENS.gold}x (₹${n0(tpAt(SENS.gold))}); on the post-embargo window alone ${SENS.post}x (₹${n0(tpAt(SENS.post))}).`,
    }),
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${PBM.bull}x (75th percentile of forward P/B since 2021).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `No equity raise; AUM +22% / +19% / +18%; yield on AUM {{as.yieldOnAum.0|n1}}% → {{as.yieldOnAum.2|n1}}%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}} of AUM; ROE {{F.roe.0|pct0}} → {{F.roe.2|pct0}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${PBM.bear}x (the low reached in Apr-May 2026).`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What else could the target be? (₹ a share, on our Sep-28E book unless stated)', head: ['Basis', 'Multiple', 'Value', 'vs CMP'], rows: [
      { hl: true, cells: ['**House rule (base)**', `${pbMult}x`, '{{dcf.tp|inr}}', '{{dcf.upside|chg}}'] },
      ['Own median since 2021, no sector adjustment', `${SENS.noSector}x`, `₹${n0(tpAt(SENS.noSector))}`, pc((tpAt(SENS.noSector) / price - 1) * 100)],
      ['Post-embargo window only (Oct-2024 on)', `${SENS.post}x`, `₹${n0(tpAt(SENS.post))}`, pc((tpAt(SENS.post) / price - 1) * 100)],
      ['Gold peers\' move instead of all lenders', `${SENS.gold}x`, `₹${n0(tpAt(SENS.gold))}`, pc((tpAt(SENS.gold) / price - 1) * 100)],
      ['Motilal Oswal SOTP restated', `${n2(sotpMult)}x`, `₹${n0(sotpPs)}`, pc((sotpPs / price - 1) * 100)],
      [`With a ₹${n0(RAISE)} cr raise at ₹${n0(price)} (FY27E)`, `${pbMult}x`, `₹${n0(RAISED.tp)}`, pc((RAISED.tp / price - 1) * 100)],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'n2', colFmt: 'inr1', corner: 'P/B (x) \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${AS.valuation.g}%, book at Sep-27E` },
    ] },
    { exhibit: { type: 'table', title: 'Listed lenders at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'P/B (x)', 'vs 5-yr median P/B', 'P/E (x)', 'ROE FY26', 'ROA FY26', 'Revenue growth FY26'], rows: PEERS.map(p => [p.symbol === 'IIFL' ? '**IIFL Finance**' : shortName(p.symbol), n0(p.mcapCr), f1(p.pb), p.pbVs != null && !['BAJAJHFL', 'HDBFS'].includes(p.symbol) ? pc(p.pbVs) : 'n.m.', f1(p.pe), p.roe != null && Number.isFinite(p.roe) ? `${n1(p.roe)}%` : 'n.a.', p.roa != null && Number.isFinite(p.roa) ? `${n2(p.roa)}%` : 'n.a.', p.revG != null ? pc(p.revG) : 'n.a.']), source: `Screener.in (consolidated where available; Aditya Birla Capital standalone file, as in our other lender reports), trailing multiples scaled to the NSE close on ${ASOF_TXT}; ROE and ROA here = net profit incl. minorities ÷ average total equity / assets from each Screener file (IIFL 13.8%; our model ROE is 12.6% on attributable profit and equity, the company reports 13.1%). HDB Financial (listed Jul-2025) and Bajaj Housing Finance (Sep-2024): n.m.` } },
  ],
};

module.exports = { valuation, ...require('./IIFL.part6b') };
