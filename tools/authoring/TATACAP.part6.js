// Tata Capital report, part 6: valuation (street table, multiple derivation, own forward P/B chart, cross-checks,
// scenarios, sensitivities, peers). Risks, glossary and statement notes are in part6b.
const X = require('./TATACAP.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PBL, PBW, PB6, PEW, fmPbW, fmPbL, fwdPb, fwdPbNow, trailPb, trailPbJun,
  PEERS, P, DR_SYMS, secPbW, secPbL, secPb5, secPeW, secPbW10, shortName, altListing, altTen, altNoSector, tpAt, rating, ST, shortDate, onSep28, mosl, jm } = X;
const { ratingFor } = require('../../src/ratings');

const drTxt = (s, k) => `${shortName(s)} ${pc(P[s][k])}`;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const trailAtTarget = V.tp / F.bvps[0];
const MU = AS.valuation.blend.methods[0].multiple;
const r05 = x => Math.round(x * 20) / 20;
const alt5 = r05(PBW.med * (1 + secPb5 / 100));
const rowOf = (label, mult, note) => { const tp = tpAt(mult), up = (tp / price - 1) * 100; return [label, `${mult.toFixed(2)}x`, `₹${n0(tp)}`, pc(up), ratingFor(up), note]; };
const histChart = { type: 'line', title: `One-year-forward P/B: our ${pbMult.toFixed(1)}x vs history`, unit: 'Price ÷ next full-year book value per share (x)', x: fwdPb.map(x => x[0]), series: [{ name: 'Forward multiple', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: PBW.med, text: `Since Nov-2025: ${n2(PBW.med)}x` }, { v: pbMult, text: `Our target: ${pbMult.toFixed(1)}x`, color: '#cf8f1f' }], source: 'Screener.in daily prices and the NSE close on 30-Sep-2026; book value per share; GAM estimates FY27-28E. The step down in Apr-2026 is the switch from FY27E to FY28E book.' };
const withHist = blocks => blocks.map(bk => (bk.exhibit && bk.exhibit.type === 'hbar' && /cross-checks vs the share price/.test(bk.exhibit.title) ? { pair: [histChart, bk.exhibit] } : bk));

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult.toFixed(1)}x Sep-28E book gives {{dcf.tp|inr}}; the intrinsic checks are lower`,
  blocks: [
    ...withHist(streetBlocks('TATACAP', {
      rating, noOurEps: true,
      streetIntro: 'Brokers that disclose a method value Tata Capital on **price to book value (P/B) on FY28E book**: Motilal Oswal 2.7x Mar-28E, JM Financial 2.8x FY28E, Nuvama 2.6x Jun-28E (its July note), Systematix 2.7x FY28E adjusted book. P/B suits a lender whose book compounds steadily. We use the same method on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), which is ~8% larger than FY28E book, so our multiple reads lower than the street\'s for the same price. Targets are as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'A clean, well-funded lender priced for the ROE it has yet to earn',
      streetSource: 'Motilal Oswal (28-Jul-2026) note; JM Financial, Nuvama, Citi, Systematix, Nomura from BusinessToday (Mar-Sep 2026); IIFL Capital from Business Standard (Nov-2025). n.d. = method not disclosed in the sources we saw. Emkay (Add ₹360, Sep-2026 target, Oct-2025) left out as lapsed.',
      derivationIntro: `Tata Capital listed on 13-Oct-2025, so it has under twelve months of history. Under our recently-listed rule we leave out the listing month and use every daily close from 1-Nov-2025 to ${ASOF_TXT} (${PBW.n} points), and adjust for how far listed lenders moved against their own medians over the same months, so that nothing is counted twice. The listing was muted (₹330 on day one vs the ₹326 issue price), so including October changes nothing (since-listing median ${n2(PBL.med)}x). The house forward series (every fifth point) gives ${fmPbW.median}x for the same window. Peers, growth and returns are checks.`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next full-year book): **median ${n2(PBW.med)}x since 1-Nov-2025** (25th-75th percentile ${n2(PBW.p25)}-${n2(PBW.p75)}x, range ${n2(PBW.min)}-${n2(PBW.max)}x); ${n2(PB6.med)}x since Apr-2026; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${n2(PBW.med)}x`],
        ['2. Sector move', `Lenders' trailing P/B on ${ASOF_TXT} vs their own median since 1-Nov-2025: ${DR_SYMS.map(s => drTxt(s, 'pbVsW')).join(', ')} (median ${pc(secPbW)}). Tata Capital itself ${pc(P.TATACAP.pbVsW)}; Bajaj Housing Finance left out (a mortgage lender, as in our HDB Financial report)`, `${n2(PBW.med)}x × ${(1 + secPbW / 100).toFixed(3)} ≈ **${pbMult.toFixed(1)}x Sep-28E book**`],
        ['3. Growth', `Street multiples (2.6-2.8x FY28E) come with EPS growth of ~33-37% a year (FY26-28E) and ROE of ~15.6% in FY28E (Motilal Oswal). We forecast EPS growth of ${n0((F.eps[0] / X.eps26 - 1) * 100)}% / ${n0((F.eps[1] / F.eps[0] - 1) * 100)}% and ROE of ${n1(F.roe[1])}% in FY28E`, 'Supports a multiple at or below the street\'s'],
        ['4. Peers', `Trailing P/B: Bajaj Finance ${n1(P.BAJFINANCE.pb)}x (ROE ${n0(P.BAJFINANCE.roe)}%), Cholamandalam ${n1(P.CHOLAFIN.pb)}x (${n0(P.CHOLAFIN.roe)}%), Shriram ${n1(P.SHRIRAMFIN.pb)}x (${n0(P.SHRIRAMFIN.roe)}%), HDB ${n1(P.HDBFS.pb)}x (${n0(P.HDBFS.roe)}%), L&T Finance ${n1(P.LTF.pb)}x (${n0(P.LTF.roe)}%), Aditya Birla Capital ${n1(P.ABCAPITAL.pb)}x (${n0(P.ABCAPITAL.roe)}%); Tata Capital ${n1(trailPb)}x (${n0(P.TATACAP.roe)}%)`, `${pbMult.toFixed(1)}x Sep-28E = ${n1(trailAtTarget)}x Mar-27E book at the target date: above HDB and L&T Finance, below the ~19%-ROE leaders`],
        ['5. Returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B = (15 − 10) ÷ (${n1(V.ke)} − 10) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'Fundamentals support less than the market pays'],
        ['6. Street', `Motilal Oswal 2.7x Mar-28E (= ${n2(onSep28(2.7))}x our Sep-28E book; its ₹${mosl.tp} = ${n2(mosl.tp / bvSep28)}x our Sep-28E book), JM Financial 2.8x FY28E (₹${jm.tp} = ${n2(jm.tp / bvSep28)}x)`, `Our ${pbMult.toFixed(1)}x is below the street on the same book`],
      ],
      derivationSource: `Screener.in (prices; peers' P/B and P/E history to ${ASOF_TXT}, scaled to the NSE close), broker notes, GAM Research. Peer set: the ten lenders in our HDB Financial report plus HDB itself (listed Jul-2025, full history over this window).`,
      crossNote: `**What the cross-checks tell us.** P/E, derived the same way (${n1(PEW.med)}x median forward P/E since Nov-2025 × lenders' P/E move ${pc(secPeW)} = ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}), gives ₹${n0(peV)}, ${pc((peV / V.tp - 1) * 100)} vs the target. The intrinsic methods are lower: justified P/B ₹${n0(jpbV)} and residual income ₹${n0(riV)}, both at a ${n1(V.ke)}% cost of equity and a 15% long-run ROE. Put the other way, at ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income): management's 17-18% FY28 target, delivered and held. We keep the market's method for the target, as the street does; the gap to the intrinsic values is why we would not pay more than ~2.3x forward book.`,
    })),
    { exhibit: { type: 'table', title: 'How the target changes with the window and the peer set (rule-based variants)', head: ['Variant', 'P/B (Sep-28E)', 'Target', 'vs CMP', 'Rating', 'Note'], wide: [5], rows: [
      rowOf('**Base: own median since Nov-2025 × same-window move of 11 lenders**', pbMult, 'Published'),
      rowOf('Own median since listing × same-window move', altListing, `Move ${pc(secPbL)}`),
      rowOf('HDB Financial report\'s ten lenders only (HDB out)', altTen, `Move ${pc(secPbW10)}`),
      rowOf('Lenders\' move vs five-year medians instead', alt5, `Move ${pc(secPb5)}; mixes an 11-month own window with a five-year one`),
      rowOf('No sector move (sensitivity only; never the base)', altNoSector, 'Own median as it stands'),
      rowOf('Street multiple restated (Motilal Oswal 2.7x Mar-28E)', r05(onSep28(2.7)), 'On our book'),
      ['Justified P/B cross-check', `${n2(V.justifiedPb)}x Sep-27E book`, `₹${n0(jpbV)}`, pc((jpbV / price - 1) * 100), ratingFor((jpbV / price - 1) * 100), '15% ROE, 12.5% Ke; a trailing-book multiple, so on Sep-27E book'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MU.bull}x (the own median, no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +{{F.aumGrowth.0|pct}} / +{{F.aumGrowth.1|pct}} / +{{F.aumGrowth.2|pct}}; NIM ~{{F.nim.1|pct}} of AUM; credit cost 1.0%; cost-to-income → {{F.costToIncome.2|pct}}; ROE ~{{F.roe.1|pct}} in FY28E; ${pbMult.toFixed(1)}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MU.bear}x (justified P/B at a 15% ROE).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 10%, book at Sep-27E' },
    ] },
    { p: `**How sensitive the rating is.** Each 0.1x on the multiple moves the target by ~₹${n0(bvSep28 * 0.1)}. BUY needs a target of ~₹${n0(price * 1.15)} or more, i.e. ~${n2(price * 1.15 / bvSep28)}x Sep-28E book (no sector move gets there); SELL needs below ~₹${n0(price * 0.95)}, i.e. ~${n2(price * 0.95 / bvSep28)}x, roughly the justified P/B. The 30-Sep price (₹${n0(price)}, ${n2(trailPbJun)}x Jun-2026 book) is ~14% below the 52-week high of ₹383 (6-Aug-2026).` },
    { exhibit: { type: 'table', title: `Listed lenders at the ${ASOF_TXT} close: P/B and P/E vs their own history`, head: ['Company', 'P/B (x)', 'vs median since 1-Nov-25', 'vs 5-yr median', 'P/E (x)', 'P/E vs median since 1-Nov-25', 'ROE FY26'], rows: PEERS.map(p => [p.symbol === 'TATACAP' ? '**Tata Capital**' : shortName(p.symbol), p.pb != null ? n2(p.pb) : 'n.a.', p.pbVsW != null ? pc(p.pbVsW) : 'n.a.', p.pbVs5 != null ? pc(p.pbVs5) : 'n.m.', p.pe != null ? n1(p.pe) : 'n.a.', p.peVsW != null ? pc(p.peVsW) : 'n.a.', p.roe != null ? `${n1(p.roe)}%` : 'n.a.']), source: `Screener.in; trailing multiples scaled to the NSE close on ${ASOF_TXT}. Medians of the eleven lenders above Bajaj Housing Finance (Tata Capital and Bajaj Housing Finance excluded): P/B vs median since 1-Nov-2025 ${pc(secPbW)}, vs five-year medians ${pc(secPb5)}; P/E vs since 1-Nov-2025 ${pc(secPeW)}. n.m. = under five years listed.` } },
  ],
};

module.exports = { valuation, ...require('./TATACAP.part6b') };
