// CYIENT report, part 4: street view and valuation (street table, SOTP derivation with the five-year factor table and the two
// regime-break checks, the ex-DLM services multiple, sensitivities). Scenarios, DCF and peers in part4a; risks in part4b.
const X = require('./CYIENT.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HR, HBRK, HL6, HDC, HSVC, HEV, HEVB, byFy, F5, FDLM, FBRK, FERD, OWN, TECHM, MULT, SENSV, SEMIS_ROWS, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, R, CONS_PE, consAt, streetSvc, streetAtOurs, chartSvc, chart } = X;
const b = R.base, k = 1 + F5.pe / 100, fy = byFy.filter(r => r[0] >= 'FY22');
const svcMkt = (price - b.dlm - b.semis) / b.svcEps;
const neg = v => `${v < 0 ? '−' : ''}₹${n1(Math.abs(v))}`;
const THESIS = { // one line each, from the notes read in full (Choice, Arihant, Emkay, PL); others not available
  Choice: 'DET recovery pushed to H2FY27; large deals healthy; chips a long-term option with breakeven in FY28',
  Arihant: 'Near-term macro risks remain, long-term outlook intact; cut from Buy to Accumulate',
  Emkay: 'Coherent lifecycle-engineering strategy, but execution is key; growth through the two acquisitions',
  Prabhudas: 'Pivot to lifecycle engineering can lift growth; DET EBIT 13.5% / 14.0% in FY27-28E',
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy or Accumulate, ${nHold} Hold, ${nSell} Sell, Reduce or Underweight; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}; the method is a sum of the parts`,
  blocks: [
    { p: `We count ${ST.length} broker views dated between the Q1FY27 results (23-Jul-2026) and ${ASOF_TXT}: median target ₹${n0(medTp)}, average ₹${n0(avgTp)}. Four come from notes we read in full (Choice, Arihant, Emkay, PL); Nuvama, Antique and Motilal Oswal from a press round-up of the Investor Day (26-Aug-2026), when the stock rose ~24% in a week (₹893 to ₹1,107). Seven of the eight brokers that disclose a method use a sum of the parts: DET on 9-12x FY28E P/E, Cyient DLM at market less 15-30%. They disagree on the chip unit: nothing (PL, Emkay, MOSL), 0.9-1x sales (Arihant, Nuvama) or half the EAAA round (Choice).` },
    { callout: `**Where we differ:** not on method, on the services multiple. The street's 9-12x (median ${streetSvc}x) on our services EPS gives ₹${n0(streetAtOurs)}; our ${b.mult}x comes from Cyient's own five-year history less the sector's de-rating. The bears' case (Emkay, MOSL, Morgan Stanley): DET is ex-growth, the margin target keeps slipping and the 2026 deals add debt and execution risk.` },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ...FERD.rows.filter(r => r.s !== 'LTTS').map(r => [`${shortName(r.s)} (ER&D, sensitivity${r.s === 'TATATECH' ? '; since 1-Jun-2024' : ''})`, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { cells: ['ER&D factor (Tata Elxsi, KPIT, LTTS, Tata Technologies; sensitivity)', '', '', pc1(FERD.pe), '', '', pc1(FERD.ev)] },
  ['Tech Mahindra (excluded: FY24 trough)', n1(TECHM.cur), n1(TECHM.med), pc1(TECHM.move), '', '', ''],
  ['Cyient itself (not used; trailing EPS depressed by FY26 one-offs)', n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: 'Screener.in P/E and EV/EBITDA history (weekly, from 1-Oct-2021); current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our run of sector-factor.js on the nine names reproduces the brief exactly: −31.30% P/E and −34.60% EV/EBITDA.' } };

const breakTable = { exhibit: { type: 'table', title: 'Regime-break checks (sensitivities, flagged; not the base)', head: ['Window', 'Cyient multiple (median)', 'Same-window sector factor', 'Services multiple', 'Target'], rows: [
  ['Base: since Apr-2021 (EPS before one-offs)', `${n1(HB.med)}x consolidated (${HB.n} points)`, pc1(F5.pe), `${SENSV[0].m}x`, `₹${n0(SENSV[0].v)}`],
  ['Since the Cyient DLM listing (10-Jul-2023): ex-DLM services multiple', `${n1(HSVC.med)}x services (consolidated ${n1(HDC.med)}x; ${HSVC.n} points)`, pc1(FDLM.pe), `${SENSV[2].m}x`, `₹${n0(SENSV[2].v)}`],
  ['Since the Jan-2025 reset (CEO exit, guidance cut): from 1-Feb-2025', `${n1(HBRK.med)}x (${HBRK.n} points)`, pc1(FBRK.pe), `${SENSV[3].m}x`, `₹${n0(SENSV[3].v)}`],
  ['Last six months (from 1-Apr-2026; not the rule)', `${n1(HL6.med)}x (${HL6.n} points)`, pc1(X.FL6.pe), `${SENSV[4].m}x`, `₹${n0(SENSV[4].v)}`],
], source: 'Screener.in weekly prices; Cyient DLM prices (Screener.in, from 14-Jul-2023); asof-peers; GAM Research (CYIENT.mult.js). Ex-DLM services multiple = (Cyient price − DLM stake at market per share) ÷ (forward EPS − Cyient\'s share of DLM\'s forward profit).' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: a sum of the parts gives {{dcf.tp|inr}}: services at ${b.mult}x, Cyient DLM at market less 20%, chips at minus their losses`,
  blocks: [
    ...streetBlocks('CYIENT', {
      rating,
      streetIntro: 'Seven of the eight brokers that disclose a method value Cyient as a **sum of the parts**: DET services on P/E (FY28E) plus the Cyient DLM stake at market value less a discount. We do the same, on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The engine carries our SOTP as a multiple of consolidated EPS, so the "Multiple" in our row is the SOTP ÷ consolidated Sep-28E EPS.',
      street: ST.map(s => {
        const parts = (s.multiple || '').split('; '), head = parts[0] || '', rest = parts.slice(1).join('; ');
        const isPe = /^P\/E/.test(s.method || ''), th = THESIS[s.broker.split(' ')[0]];
        return [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, isPe ? 'P/E' : s.method,
          isPe ? `${parseFloat(head)}x` : (head.replace(/ \(.*\)$/, '') || '–'), s.on || '–', rup([th || (s.verified ? '' : 'Not available (press report)'), rest && `Rest of the SOTP: ${rest}`].filter(Boolean).join('. '))];
      }),
      ourThesis: `Same method; a higher services multiple (${b.mult}x vs 9-12x) from Cyient's own history`,
      streetSource: D.street.sources.join('; ') + '. * = press report, not verified against the note; n.d. = not disclosed.',
      derivationTitle: `Our SOTP: services ${b.mult}x + Cyient DLM + semiconductors = ₹${n0(b.total)} (${n1(b.composite)}x consolidated Sep-28E EPS)`,
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the IT sector has moved against its own five-year median. Cyient is outside the nine-name IT set, so the factor is the full set\'s median. No growth premium and no blend with Cyient\'s own move. The listed stake is at market less 20%; the loss-making chip unit at minus the present value of its losses to breakeven.',
      derivation: [
        ['1. Trough check', `On EPS before one-offs: ${TROUGH_ROWS.map(t => `${t.y} ₹${n1(t.eps)} = ${Math.round(t.ratio * 100)}% of the prior peak`).join('; ')}. The rule needs a loss or below 50%: none (reported FY26 is ${Math.round(TROUGH_ROWS[2].ratioRep * 100)}%). The turnaround rule does not apply.`, 'Use the full five-year history'],
        ['2. Own forward P/E since Apr-2021', `Median ${n1(HB.med)}x (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; ${n1(HR.med)}x on reported EPS). Yearly medians: ${fy.map(r => `${r[0]} ${n1(r[1])}x`).join(', ')}.`, `${n1(HB.med)}x`],
        ['3. IT sector factor (nine names, five years)', `Peers trade a median ${Math.abs(F5.pe).toFixed(2)}% below their own five-year median P/E`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${b.mult}x**`],
        ['4. Services EPS, Sep-28E', `Consolidated ₹${n1(b.cons)} less Cyient's share of Cyient DLM profit (₹${n1((b.dlmEps[1] + b.dlmEps[2]) / 2)}), plus the semiconductor loss added back (₹${n1(-(b.semisEps[1] + b.semisEps[2]) / 2)}) so it is not capitalised`, `₹${n1(b.svcEps)} × ${b.mult}x = ₹${n0(b.svc)}`],
        ['5. Cyient DLM stake', `52.11% × 7.934 cr shares × ₹914.1 (30-Sep-2026) = ₹${n0(b.dlmCr / 0.8)} cr, less 20% (PLAYBOOK listed-stake rule)`, `₹${n0(b.dlmCr)} cr = ₹${n0(b.dlm)}/share`],
        ['6. Semiconductors', `Minus the present value (Ke ${X.V.ke}%) of attributable losses from Sep-2027 to breakeven (H2FY28E and FY29E); no value for later profits (PLAYBOOK §7c)`, `${neg(b.semis)}/share`],
        ['7. Total', `₹${n0(b.svc)} + ₹${n0(b.dlm)} ${b.semis < 0 ? '−' : '+'} ₹${n1(Math.abs(b.semis))} = ₹${n1(b.total)}; ÷ consolidated Sep-28E EPS ₹${n1(b.cons)}`, `**${n1(b.composite)}x → {{dcf.tp|inr}}**`],
        ['8. Regime breaks (1-Dec decision)', `The DLM listing (Jul-2023) and the Jan-2025 reset both change what the multiple prices; their windows give ${SENSV[2].m}x and ${SENSV[3].m}x with their own factors (table below). Published on the rule as written; flagged.`, 'Sensitivity only'],
      ],
      derivationSource: `Screener.in (weekly prices; P/E and EV/EBITDA history; peers at the ${ASOF_TXT} close); company EPS before exceptional items; Cyient DLM prices; GAM Research (CYIENT.mult.js, CYIENT.val.js)`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) less net debt gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the target: it values Cyient DLM at Cyient's own multiple (6.5x EBITDA) rather than at its much higher market price. The DCF (₹${n0(mv('dcf').value)}) is close to the target. Consolidated P/E at the same ${CONS_PE}x without the SOTP would give ₹${n0(consAt)}. Neither is weighted into the target.`,
    }),
    factorTable,
    breakTable,
    { pair: [
      { type: 'line', title: `Ex-DLM services multiple since the listing: median ${n1(HSVC.med)}x; ${n1(chartSvc.at(-1)[1])}x in Sep-2026`, unit: 'Forward P/E (x)', x: chartSvc.map(x => x[0]), series: [{ name: 'Services (ex-DLM)', values: chartSvc.map(x => x[1]), fmt: 'x' }, { name: 'Consolidated', values: chart.filter(x => x[0] >= X.DLMLIST).map(x => x[1]), fmt: 'x' }], labels: 'last', source: 'Screener.in; Cyient DLM prices; GAM Research' },
      { type: 'column', title: `Cyient DLM stake (at market) as % of Cyient's price: ${Math.round(chartSvc.at(-1)[2])}% in mid-Sep, ${Math.round(b.dlm / 0.8 / price * 100)}% at the 30-Sep close`, unit: '% of Cyient share price (stake at market)', x: chartSvc.map(x => x[0]), series: [{ name: 'DLM stake', values: chartSvc.map(x => x[2]), fmt: 'pct' }], labels: 'last', source: 'Screener.in; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivities (₹ per share; not the target)', head: ['Change', 'Services multiple', 'Value', 'vs CMP', 'Rating'], rows: [
      ...SENSV.map(s => [s.k, `${s.m}x`, `₹${n0(s.v)}`, pc1(s.up), X.ratingFor(s.up)]),
      ...SEMIS_ROWS.map(s => [s.k, `${b.mult}x`, `₹${n0(s.v)}`, pc1(s.up), X.ratingFor(s.up)]),
      [`Street services multiple (median ${streetSvc}x) on our EPS`, `${streetSvc}x`, `₹${n0(streetAtOurs)}`, pc1((streetAtOurs / price - 1) * 100), X.ratingFor((streetAtOurs / price - 1) * 100)],
      [`What the price implies for services (DLM and chips as in the base)`, `${n1(svcMkt)}x`, `₹${n0(price)}`, '0%', '–'],
    ], source: 'GAM Research (CYIENT.mult.js, CYIENT.ctx.js)' } },
    ...require('./CYIENT.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./CYIENT.part4b') };
