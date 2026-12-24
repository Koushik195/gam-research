// Aptus report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks, scenarios,
// sensitivities, peers). Risks, glossary and statement notes are in part6b.
const X = require('./APTUS.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, LISTED, price, mv, pbMult, bvSep28, peMult, epsSep28, PBL, PB12, PB24, PEL, PE12, fwdPbNow, fwdPeNow, trailPb,
  P, HFC, HFCL, facL, fac12, fac24, peFacL, shortName, pbRaw, peRaw, housePb, SENS, rating, ST, shortDate, emkay, stx, pbYear } = X;

const drTxt = s => `${shortName(s)} ${pc(P[s].pbVsL)}`;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const MU = AS.valuation.blend.methods[0].multiple;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdPbNow)}x`,
  blocks: [
    ...streetBlocks('APTUS', {
      rating, noOurEps: true,
      streetIntro: 'Brokers that disclose a method value Aptus on **price to book value (P/B) on FY28E book**: Emkay 2.6x (for a Jun-27 target), Systematix a residual-income value equal to 2.7x, Axis 2.9x Sep-27E adjusted book in Feb-2026. We use the same method on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), which is ~8% larger than FY28E book, so our multiple reads lower than the street\'s for the same price. Targets are as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Best-in-class returns at a de-rated price; asset quality is the watch-point',
      streetSource: 'Emkay (2-Aug-2026), Systematix via Business Upturn (31-Aug-2026), Citi via Business Today (29-Jun-2026), Axis Direct and IDBI Capital via Trendlyne listings (May-2026; Axis method from its Feb-2026 note). n.d. = method not disclosed in the sources we saw',
      derivationIntro: `Aptus listed on 24-Aug-2021, five months after the April-2021 start of our standard window, so we use its whole listed history. It listed below its ₹353 issue price, so there were no IPO-premium months to skip. We take the median one-year-forward P/B over that history and adjust it for how far housing-finance multiples have moved against their own medians over the same five years: measuring both over the same window avoids counting the sector's de-rating twice. The stock de-rated almost without a break (calendar-year medians ${n1(pbYear(2022))}x in 2022, ${n1(pbYear(2024))}x in 2024, ${n1(pbYear(2026))}x in 2026); per our rule the base keeps the full window and the recent windows are flagged sensitivities.`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next full-year book) on ${PBL.n} weekly closes since listing: **median ${PBL.med}x** (range ${PBL.min}-${PBL.max}x; quartiles ${PBL.p25}-${PBL.p75}x; ${housePb}x on the house five-weekly series). ${PB24.med}x since Apr-2024; ${PB12.med}x over the last 12 months; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${PBL.med}x`],
        ['2. Sector move', `HFC P/B on ${ASOF_TXT} vs their own medians since 24-Aug-2021: ${HFCL.map(drTxt).join(', ')} (median ${pc1(facL)}). Aadhar and Bajaj Housing listed in 2024 and lack the window; Aptus excluded`, `${PBL.med}x × ${(1 + facL / 100).toFixed(3)} = ${n2(pbRaw)}x ≈ **${pbMult}x Sep-28E book**`],
        ['3. Growth', `Street multiples (2.6-2.7x FY28E) assume ~22% AUM and ~18% EPS growth with ROE ~20%. We forecast EPS growth of ${n1(F.epsGrowth[0])}/${n1(F.epsGrowth[1])}/${n1(F.epsGrowth[2])}% and ROE of ~20% (${n1(Math.min(...F.roe))}-${n1(Math.max(...F.roe))}%)`, 'In line with the street; supports a multiple near the street\'s'],
        ['4. Peers', `Trailing P/B: Home First ${n1(P.HOMEFIRST.pb)}x (ROE ${n1(P.HOMEFIRST.roe)}%), Aadhar ${n1(P.AADHARHFC.pb)}x (${n1(P.AADHARHFC.roe)}%), Aavas ${n1(P.AAVAS.pb)}x (${n1(P.AAVAS.roe)}%), Can Fin ${n1(P.CANFINHOME.pb)}x (${n1(P.CANFINHOME.roe)}%); Aptus ${n1(trailPb)}x (${n1(P.APTUS.roe)}%)`, `${pbMult}x Sep-28E = ${n1(V.tp / F.bvps[0])}x Mar-27E book at the target date, about Home First's multiple today with a higher ROE`],
        ['5. Returns', `ROE ~20% (${n1(Math.min(...F.roe))}-${n1(Math.max(...F.roe))}%, FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B = (18 − 10) ÷ (${n1(V.ke)} − 10) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'Fundamentals support ~2.6x trailing book: consistent with the target'],
        ['6. Street', `Emkay 2.6x FY28E (its ₹${emkay.tp} = ${n1(emkay.tp / bvSep28)}x our Sep-28E book); Systematix ≈2.7x FY28E (₹${stx.tp})`, `Our ${pbMult}x Sep-28E is below both brokers that disclose a multiple`],
      ],
      derivationSource: `Screener.in (prices and P/B history to ${ASOF_TXT}; peers scaled to the NSE close), broker notes, GAM Research. Own series: every weekly close since ${shortDate(LISTED)} plus the 30-Sep close; book = actual FY23-FY26, then GAM FY27E-FY28E.`,
      history: { field: 'bvps', from: LISTED, median: PBL.med, label: `Median since listing: ${PBL.med}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** P/E, derived the same way (${PEL.med}x median forward P/E since listing × the HFC P/E move ${pc(peFacL)} = ${n1(peRaw)}x, rounded to ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}), gives ₹${n0(peV)}, ${pc((peV / V.tp - 1) * 100)} vs the target. The intrinsic methods bracket it: justified P/B ₹${n0(jpbV)} and residual income ₹${n0(riV)}, both at a ${n1(V.ke)}% cost of equity and an 18% long-run ROE. At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income), well below the 20% Aptus earns today: it is pricing in the margin and asset-quality pressure we see, and more.`,
    }),
    { exhibit: { type: 'table', title: 'How the multiple moves with the window and the peer set (flagged rows are sensitivities, not the base)', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)'], wide: [0], rows: SENS.map(r => ({ hl: r.k === 'base', cells: [r.label, `${r.own}x`, r.n ? `${pc1(r.fac)} (${r.n} names)` : '–', `${r.mult}x`, n0(r.tp)] })), source: 'Screener.in, GAM Research. Last-12-month row: seven HFCs incl. Aadhar and Bajaj Housing (BAJAJHFL.ctx.js window). Since-Apr-2024 row: the five names with that history.' } },
    { callout: `**Flag: a steady de-rating.** On the last 12 months the same arithmetic gives ${SENS[1].mult}x (₹${n0(SENS[1].tp)}, ${pc((SENS[1].tp / price - 1) * 100)} vs the price), and since Apr-2024 ${SENS[2].mult}x (₹${n0(SENS[2].tp)}). The base uses the full listed history as our rule requires. The case for it: Aptus's ROE is higher today (20%) than in 2022-23 (15-16%), when it traded at 3-4x forward book, and growth (~21%) has slowed but not collapsed. The case against: the market has marked down affordable lenders' growth and asset quality, and a 12-month view would put the target only ~15% above the price.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MU.bull}x (own median since Apr-2024).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +{{F.aumGrowth.0|pct}} / +{{F.aumGrowth.1|pct}} / +{{F.aumGrowth.2|pct}}; credit cost {{F.creditCost.0|n2}}% → {{F.creditCost.2|n2}}%; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MU.bear}x (today's forward P/B: no recovery).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 10%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: `Housing-finance companies at the ${ASOF_TXT} close: P/B and P/E vs their own history`, head: ['Company', 'P/B (x)', 'vs median since 24-Aug-21', 'vs 12-month median', 'P/E (x)', 'vs P/E median since 24-Aug-21', 'ROE FY26'], rows: [...HFC, 'APTUS'].map(s => P[s]).map(p => [p.symbol === 'APTUS' ? '**Aptus Value Housing**' : shortName(p.symbol), n1(p.pb), p.pbVsL != null ? pc(p.pbVsL) : 'n.m.', p.pbVs12 != null ? pc(p.pbVs12) : 'n.a.', p.pe != null ? n1(p.pe) : 'n.a.', p.peVsL != null ? pc(p.peVsL) : 'n.m.', `${n1(p.roe)}%`]), source: `Screener.in; trailing multiples scaled to the NSE close on ${ASOF_TXT}. Median moves (excl. Aptus): P/B ${pc1(facL)} since 24-Aug-2021 (five names), ${pc1(fac12)} vs 12-month medians (seven); P/E ${pc1(peFacL)}. n.m. = listed after Aug-2021. Aptus's own Screener P/B series starts after listing, so its since-listing cell is n.m.` } },
  ],
};

module.exports = { valuation, ...require('./APTUS.part6b') };
