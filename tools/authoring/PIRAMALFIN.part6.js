// Piramal Finance report, part 6: valuation (street table, multiple derivation from the stock's own forward P/B
// since the 7-Nov-2025 listing × the lender set's same-window move, sensitivities of that choice, the sum-of-the-parts
// cross-check with the Shriram stake, what the price assumes, scenarios, grids, peers). Risks etc. in part6b.
const X = require('./PIRAMALFIN.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB, PE, fwdPb, fwdPbNow, PEERS, P, DR_SYMS,
  sectorPbL, sectorPeL, sectorPb5, shortName, rating, ST, shortDate, SENS, STAKES, stakeSum, SOTP, NORAISE, tpMed } = X;

const drTxt = s => `${shortName(s)} ${pc(P[s].pbVsL)}`;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const mPb = AS.valuation.blend.methods[0].multiple;
const onSep28 = (m, base) => m * base / bvSep28;
const fwdChart = fwdPb.map(([d, v]) => [d, Math.round(v * 100) / 100]);
const histChart = { type: 'line', title: `Forward P/B since listing: our ${pbMult}x vs the ${PB.med.toFixed(2)}x median`, unit: 'Price ÷ next full-year book per share (x), every weekly close', x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'last', min: 0.8, max: 1.7, lines: [{ v: PB.med, text: `Median ${PB.med.toFixed(2)}x` }, { v: pbMult, text: `Our target: ${pbMult}x`, color: '#cf8f1f' }], source: `Screener.in prices from the 7-Nov-2025 listing to ${ASOF_TXT}; GAM FY27-28E book` };
const withHist = blocks => blocks.map(bk => (bk.exhibit && bk.exhibit.type === 'hbar' && /cross-checks vs the share price/.test(bk.exhibit.title) ? { pair: [histChart, bk.exhibit] } : bk));

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the market already pays for the transformation`,
  blocks: [
    ...withHist(streetBlocks('PIRAMALFIN', {
      rating, noOurEps: true,
      streetIntro: `All three brokers value Piramal Finance on **price to book value (P/B)** on FY28-29E book: Emkay 1.4x Jun-28E book, Arihant 1.5x FY29E adjusted book, and Motilal Oswal a **sum of the parts** (lending at 1.6x Mar-28E book, plus the Shriram General Insurance stake ₹${STAKES.shriramGI}, the Pramerica Life JV ₹${STAKES.life} and the alternatives business ₹${STAKES.alternatives} a share). The legacy book (2% of AUM) is now too small for anyone to value separately. We use P/B on the whole consolidated book, as two of the three brokers and the Cholamandalam, L&T Finance and Poonawalla reports do, and show the Motilal Oswal-style sum of the parts as a cross-check. Book is the right anchor because FY26 earnings were almost all one-off.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'Transformation done and priced; ROE below cost of equity until FY29E+',
      streetSource: 'Motilal Oswal and Emkay via InvestmentGuru India; Arihant Capital research site. All dated 17-Jul-2026',
      derivationIntro: `FY24 was a loss year, so the house turnaround rule would start the stock's own window on 1-Apr-2025. But the listed history only begins on 7-Nov-2025: PEL's Apr-Sep 2025 prices are not in our data, and the Screener chart before the listing is DHFL's old listing. So we use **every weekly close since the listing** (${PB.n} weeks) and pair it with the lender set's move over the **same window**, as we did for Bajaj Housing Finance and HDB Financial. This differs from the L&T Finance report, which paired a short own window with the five-year sector move; we show that basis as a sensitivity (it gives ${SENS[1].mult}x).`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next full-year book) since listing: median **${PB.med.toFixed(2)}x**, 25th-75th percentile ${PB.p25.toFixed(2)}-${PB.p75.toFixed(2)}x, range ${PB.min.toFixed(2)}-${PB.max.toFixed(2)}x; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${PB.med.toFixed(2)}x`],
        ['2. Sector move', `Trailing P/B on ${ASOF_TXT} vs its median since 7-Nov-2025, nine lenders: ${DR_SYMS.map(drTxt).join(', ')} (median **${pc1(sectorPbL)}**). Five-year basis ${pc1(sectorPb5)}`, `${PB.med.toFixed(2)}x × ${(1 + sectorPbL / 100).toFixed(3)} = ${n2(PB.med * (1 + sectorPbL / 100))}x → **${pbMult}x Sep-28E book**`],
        ['3. Growth and returns', `The window priced 25-30% AUM growth and FY27-28E ROE of ~8-10% with a tax shield; we forecast the same (ROE ${n1(F.roe[0])}-${n1(F.roe[2])}%)`, 'No regime adjustment'],
        ['4. Peers', `Trailing P/B: Cholamandalam ${n1(P.CHOLAFIN.pb)}x (ROE ${n1(P.CHOLAFIN.roe)}%), L&T Finance ${n1(P.LTF.pb)}x (${n1(P.LTF.roe)}%), M&M Financial ${n1(P['M&MFIN'].pb)}x (${n1(P['M&MFIN'].roe)}%), Poonawalla ${n1(P.POONAWALLA.pb)}x (${n1(P.POONAWALLA.roe)}%), Aditya Birla Capital ${n1(P.ABCAPITAL.pb)}x (${n1(P.ABCAPITAL.roe)}%); Piramal ${n2(V.currentPb)}x Mar-26 book (ROE ${n1(X.fin.roe[1])}%)`, `${pbMult}x Sep-28E = ${n2(V.tp / F.bvps[0])}x Mar-27E book at the target date: a premium to its ROE, a discount to higher-ROE lenders`],
        ['5. Returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B = (13 − 10) ÷ (${n1(V.ke)} − 10) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'Fundamentals support less than the multiple'],
        ['6. Street', `Motilal Oswal 1.6x, Arihant 1.5x and Emkay 1.4x their FY28-29E books (≈${n2(onSep28(1.6, 1480))}x, ${n2(onSep28(1.5, 1696))}x and ${n2(onSep28(1.4, 1545.5))}x on our Sep-28E book)`, `Our ${pbMult}x is below all three`],
      ],
      derivationSource: `Screener.in (prices and peers' P/B to ${ASOF_TXT}); broker notes; GAM Research. The set excludes Bajaj Housing Finance and HDB Financial on the five-year basis only; including them on the same-window basis changes nothing (see sensitivity).`,
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}, derived the same way: ${PE.med.toFixed(1)}x own median since listing × set ${pc1(sectorPeL)}) gives ₹${n0(peV)}, close to the price, but EPS is untaxed until ~2032. The intrinsic methods are well below: justified P/B ₹${n0(jpbV)}, residual income ₹${n0(riV)} (both ${n1(V.ke)}% cost of equity, ${AS.valuation.sustainableRoe}% long-run ROE). At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}}.`,
    })),
    { h: 'How much the choice of window matters' },
    { exhibit: { type: 'table', title: 'Target multiple under other reasonable choices (same Sep-28E book)', head: ['Basis', 'Own median', 'Set move', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: SENS.map((s, i) => ({ hl: i === 0, cells: [s.label, `${n2(s.med)}x`, pc1(s.move), `${s.mult}x`, n0(s.tp), pc1(s.up)] })), source: 'GAM Research; ratings bands from src/ratings.js' } },
    { p: `Every basis gives ₹${n0(Math.min(...SENS.map(s => s.tp)))}-${n0(Math.max(...SENS.map(s => s.tp)))}, at or below the price: a SELL or a HOLD, never a BUY. The top of the range comes from ignoring the sector move altogether, which would ignore that listed lenders de-rated ~${Math.abs(Math.round(sectorPbL))}% since Piramal listed while Piramal itself held its multiple.` },
    { h: 'Sum of the parts and the Shriram stake' },
    { exhibit: { type: 'table', title: 'Cross-check: lending on our multiple plus Motilal Oswal\'s values for the stakes (₹ a share)', head: ['Part', 'Basis', '₹ a share'], rows: [
      ['Lending business', `${pbMult}x Sep-28E book of ₹${n0(bvSep28)} (book includes the stakes at carrying value)`, n0(SOTP.lending)],
      ['Shriram General Insurance stake', 'Motilal Oswal (17-Jul-2026)', String(STAKES.shriramGI)],
      ['Pramerica Life JV (50%)', 'Motilal Oswal', String(STAKES.life)],
      ['Alternatives business', 'Motilal Oswal', String(STAKES.alternatives)],
      { hl: true, cells: ['**Sum of the parts**', `rounded; ${pc1(SOTP.up)} vs CMP`, `**${n0(SOTP.tp)}**`] },
    ], source: 'Motilal Oswal (17-Jul-2026); GAM Research' } },
    { p: `**Treatment of the Shriram stake.** Emkay and Arihant leave the stakes inside book (Emkay calls the Shriram General stake and tax losses a "top-up"); Motilal Oswal adds them on top of 1.6x book. We follow the majority and the house method (whole book), so the stakes earn our multiple at carrying value. Adding Motilal Oswal's ₹${stakeSum} a share on top would double-count part of their book value, which is why we treat ₹${n0(SOTP.tp)} as an upper cross-check. It would still be a HOLD, not a BUY.` },
    { h: 'What the price already assumes' },
    { exhibit: { type: 'table', title: 'Long-run ROE: what the price implies vs what anyone forecasts', head: ['Measure', 'ROE (%)', 'Basis'], wide: [2], rows: [
      { hl: true, cells: ['**Implied by the 30-Sep price (residual income)**', '**{{dcf.impliedRoe|pct}}**', `₹${n0(price)}; ${n1(V.ke)}% cost of equity; our FY27-29E then a fade`] },
      ['Implied by the price (Gordon P/B on Mar-26 book)', '{{dcf.impliedRoeJpb|pct}}', `${n2(V.currentPb)}x Mar-26 book; g = 10%`],
      ['Motilal Oswal, FY28E', String(X.se('Motilal Oswal', 'FY28E').roe), 'Untaxed'],
      ['Emkay, FY29E', '~13', 'Untaxed'],
      ['GAM, FY27E / FY28E / FY29E', `${n1(F.roe[0])} / ${n1(F.roe[1])} / ${n1(F.roe[2])}`, 'This report; untaxed'],
      ['GAM long-run (residual income, justified P/B)', String(AS.valuation.sustainableRoe), 'After the tax shield ends'],
    ], source: 'GAM Research; broker notes (17-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${mPb.bull}x (75th percentile since listing).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE {{F.roe.0|pct0}} → {{F.roe.2|pct0}}; ₹2,100 cr QIP (FY27E) and ₹1,750 cr warrants (FY28E); ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${mPb.bear}x (the low since listing).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B \\ book', ...V.sensPrimary.metrics.map((m, i) => `${['Bear', 'Base', 'Bull'][i]} ₹${n0(m)}`)], rows: [0.95, 1.1, 1.2, 1.3, 1.4].map(x => ({ hl: x === pbMult, cells: [`${x}x`, ...V.sensPrimary.metrics.map(m => n0(Math.round(x * m / 10) * 10))] })), source: 'GAM Research; 0.95x and 1.4x are the bear and bull multiples' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 10%, book at Sep-27E' },
    ] },
    { p: `**How sensitive the rating is.** Each 0.05x on the multiple moves the target by ~₹${n0(bvSep28 * 0.05)}; ${SENS[1].mult}x would give ₹${n0(SENS[1].tp)} (HOLD). Without the QIP and warrants, the same ${pbMult}x gives ~₹${n0(NORAISE.tp)}. The street median is ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'Listed lenders at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'P/B (x)', 'vs median since 7-Nov-25', 'vs 5-yr median', 'P/E (x)', 'ROE FY26', 'ROA FY26'], rows: [...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), p.pb != null ? n1(p.pb) : 'n.a.', p.pbVsL != null ? pc(p.pbVsL) : 'n.a.', p.pbVs5 != null && !['BAJAJHFL', 'HDBFS'].includes(p.symbol) ? pc(p.pbVs5) : 'n.m.', p.pe != null ? n1(p.pe) : 'n.a.', p.roe != null ? `${n1(p.roe)}%` : 'n.a.', p.roa != null ? `${n2(p.roa)}%` : 'n.a.']),
      { hl: true, cells: ['**Piramal Finance**', n0(X.mcap), n2(V.currentPb), `${pc((fwdPbNow / PB.med - 1) * 100)} (forward)`, 'n.m.', n1(price / X.eps26), `${n1(X.fin.roe[1])}%`, `${n2(X.fin.roa[1])}%`] }],
      source: `Screener.in (consolidated; SBI Cards, Bajaj Housing Finance, Aditya Birla Capital and HDB Financial standalone), trailing multiples scaled to the NSE close on ${ASOF_TXT}. Piramal's trailing P/E uses FY26 EPS, which is almost all one-off gains.` } },
  ],
};

module.exports = { valuation, ...require('./PIRAMALFIN.part6b') };
