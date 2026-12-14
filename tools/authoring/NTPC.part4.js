// NTPC report, part 4: street view and valuation (street table, SOTP derivation with the P/B factor table and the two
// regime-break checks, forward P/B history, sensitivities). How firm, scenarios, DCF in part4a; risks in part4b.
const X = require('./NTPC.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, n0, n1, n2, pc1, rup, ASOF_TXT, price, mv, epsSep28, peMult, HPB, HPB_RR, HPB_NG, HPB_L6, HCORE, HPE, HPE_R, byFy, PB5, PBRR, PBNG, PBL6, OWNPB, PE5, OWNPE, MULT, SENSV, NGROWS, TROUGH, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, R, B0, coreImplied, coreAt, sPb, coreSer } = X;
const k = 1 + PB5.f / 100, fy = byFy.filter(r => r[0] >= 'FY22'), med = (r, s) => r.rows.find(x => x.s === s);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nHold} Neutral, ${nSell} Sell; targets ₹${n0(tps[0])}-${n0(tps.at(-1))} (median ₹${n0(medTp)}); the method is a sum of the parts on book`,
  blocks: [
    { p: `We count ${ST.length} standing broker views on ${ASOF_TXT}, most dated after the Q1FY27 results and the Analysts Meet (27-Jul-2026): median target ₹${n0(medTp)}, average ₹${n0(avgTp)}, ${Math.round((medTp / price - 1) * 100)}% above the close. Six come from notes we read in full (MOSL, PL, Axis, ICICI Direct, Geojit; JM's method from a press summary); the rest from press reports and aggregators. Of the six that disclose a method, four value the power business on **book or regulated equity inside a sum of the parts** (Axis, MOSL, PL, JM), one on P/E (ICICI Direct, also a SOTP) and one on EV/EBITDA (Geojit). All SOTPs carry NGEL at market less 0-25%.` },
    { callout: `**Where we differ:** not on method but on the multiple. The street pays 1.9-2.3x for the power business; on our core book its median target (₹${n0(medTp)}) implies ~${n2(coreAt(medTp))}x. NTPC's own forward P/B has averaged ${n2(HPB.med)}x since Apr-2021, and only ${n2(HCORE.med)}x for the core since NGEL listed. The street is paying for the 150 GW plan, nuclear and storage before they earn; we pay for what the regulated book earns today. Kotak (Sell, ₹335) and MOSL (Neutral) are closest to us.` },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The power sector factor, peer by peer (30-Sep-2026 close vs each peer\'s own median; P/B on exact published book)', head: ['Peer', 'P/B now', 'P/B five-year median', 'P/B move', 'Since Jul-2023', 'Since Nov-2024', 'P/E move', 'EV/EBITDA move'], rows: [
  ...PB5.rows.map(r => { const pe = PE5.rows.find(x => x.s === r.s) || {}; return [shortName(r.s), n2(r.cur), n2(r.med), pc1(r.move), pc1(med(PBRR, r.s).move), pc1(med(PBNG, r.s).move), pe.move != null ? pc1(pe.move) : '–', pe.moveEv != null ? pc1(pe.moveEv) : '–']; }),
  { hl: true, cells: ['**Factor: median of the nine peers**', '', '', `**${pc1(PB5.f)}**`, `**${pc1(PBRR.f)}**`, `**${pc1(PBNG.f)}**`, `**${pc1(PE5.pe)}**`, `**${pc1(PE5.ev)}**`] },
  ['NTPC itself (not used)', n2(OWNPB.cur), n2(OWNPB.med), pc1(OWNPB.move), '', '', pc1(OWNPE.move), pc1(OWNPE.moveEv)],
], source: `P/B: weekly NSE closes from 1-Oct-2021 ÷ the latest book value per share published by each date (Screener.in balance sheets; half-year books where published), NSE close 30-Sep-2026 (asof-peers); GAM Research (NTPC.mult.js). P/E and EV/EBITDA: tools/authoring/sector-factor.js on the same nine names reproduces the brief exactly (${pc1(PE5.pe)} and ${pc1(PE5.ev)}). The brief's rough chart read of the P/B move was ~0%; on exact book it is ${pc1(PB5.f)} (Nava's +60% is the only rise). Last-six-months factor: ${pc1(PBL6.f)}.` } };

const breakTable = { exhibit: { type: 'table', title: 'Regime-break checks (sensitivities, flagged; not the base)', head: ['Window', 'NTPC multiple (median)', 'Same-window peer move', 'Core multiple', 'Target', 'Rating'], rows: [
  ['Base: since Apr-2021', `${n2(HPB.med)}x consolidated (${HPB.n} points)`, pc1(PB5.f), `${SENSV[0].m}`, `₹${n0(SENSV[0].v)}`, X.ratingFor(SENSV[0].up)],
  ['Since the power/PSU re-rating (from 1-Jul-2023)', `${n2(HPB_RR.med)}x (${HPB_RR.n} points)`, pc1(PBRR.f), `${SENSV[1].m}`, `₹${n0(SENSV[1].v)}`, X.ratingFor(SENSV[1].up)],
  ['Since NGEL listed (27-Nov-2024): ex-NGEL core multiple', `${n2(HCORE.med)}x core (consolidated ${n2(HPB_NG.med)}x; ${HCORE.n} points)`, pc1(PBNG.f), `${SENSV[2].m}`, `₹${n0(SENSV[2].v)}`, X.ratingFor(SENSV[2].up)],
  ['Last six months (from 1-Apr-2026; not the rule)', `${n2(HPB_L6.med)}x (${HPB_L6.n} points)`, pc1(PBL6.f), `${SENSV[3].m}`, `₹${n0(SENSV[3].v)}`, X.ratingFor(SENSV[3].up)],
], source: 'Screener.in weekly prices and published book values; NGEL prices from 29-Nov-2024; GAM Research (NTPC.mult.js). Core multiple = (NTPC price − NGEL stake at market per share) ÷ (forward book − NTPC\'s share of NGEL\'s forward book).' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: a sum of the parts gives {{dcf.tp|inr}}: the core at ${n2(B0.mult)}x book plus NTPC Green at market less 20%`,
  blocks: [
    ...streetBlocks('NTPC', {
      rating, noOurEps: true,
      streetIntro: 'The majority values NTPC as a **sum of the parts on book**: the regulated power business on price-to-book or regulated equity (FY28E or Sep-28E), plus the listed NGEL stake at market less a discount. We do the same on the book the market will look at in September 2027 (Sep-28E: half Mar-28E, half Mar-29E). The engine carries our SOTP as one composite multiple of consolidated Sep-28E book.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.method || 'n.d.', rup((s.multiple || '').split('; ')[0] || '–'), s.on || '–', rup(s.thesis || 'Not available (press report)')]),
      ourThesis: `Same method; the core at ${n2(B0.mult)}x from NTPC's own history less the sector's de-rating, not 1.9-2.3x`,
      streetSource: D.street.sources.join('; ') + '. * = press report or aggregator, not verified against the note; n.d. = not disclosed. JM\'s method is from a press summary.',
      derivationTitle: `Our SOTP: core ${n2(B0.mult)}x + NGEL = ₹${n0(B0.total)} (${B0.composite.toFixed(3)}x consolidated Sep-28E book)`,
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward multiple since Apr-2021, on the street\'s method, adjusted only by how far the sector has moved against its own five-year median; P/B rounded to 0.05x. No growth premium, no blend with NTPC\'s own de-rating. Bull and bear use the 75th and 25th percentiles times the same factor.',
      derivation: [
        ['1. Trough and turnaround checks', `Forward EPS before one-offs never fell below half the prior three-year peak (${TROUGH.map(t => `${t.y} ${Math.round(t.ratio * 100)}%`).join(', ')}); book value rose every year. Turnaround rule: not applicable.`, 'Full window kept'],
        ['2. Own forward P/B since Apr-2021', `Median ${n2(HPB.med)}x (${HPB.n} points; 25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x), price ÷ next year-end book (exact, Screener). Yearly medians: ${fy.map(r => `${r[0]} ${n2(r[1])}x`).join(', ')}.`, `${n2(HPB.med)}x`],
        ['3. Power sector P/B factor (nine peers, five years)', `Peers trade a median ${Math.abs(PB5.f).toFixed(2)}% below their own five-year median P/B (table below)`, `${n2(HPB.med)}x × ${k.toFixed(4)} = ${n2(HPB.med * k)}x → **${n2(B0.mult)}x**`],
        ['4. Core book, Sep-28E', `Consolidated owners' book ₹${n2(B0.cons)} a share less NTPC's 89.01% of NGEL's book (₹${n2(B0.ngelBv)}; no new equity assumed)`, `₹${n2(B0.core)} × ${n2(B0.mult)}x = ₹${n0(B0.coreVal)}`],
        ['5. NGEL stake', `750 cr shares × ₹93.37 (30-Sep-2026) = ₹${n0(B0.ngelMkt)} cr, less 20% (house listed-stake rule)`, `₹${n0(B0.ngelCr)} cr = ₹${n1(B0.ngel)}/share`],
        ['6. Minorities', 'None deducted separately: the core is owners\' book (THDC, BRBCL, PVUNL minorities already outside it); NGEL is valued as NTPC\'s own 89.01%. NGEL\'s book is taken out of the core before NGEL is added at market, so nothing is counted twice.', '–'],
        ['7. Total', `₹${n0(B0.coreVal)} + ₹${n1(B0.ngel)} = ₹${n1(B0.total)}; ÷ consolidated Sep-28E book ₹${n2(B0.cons)}`, `**${B0.composite.toFixed(3)}x → {{dcf.tp|inr}}**`],
        ['8. Regime breaks (1-Dec decision)', `The Jul-2023 re-rating gives the same ${SENSV[1].m}; the NGEL listing changes what the consolidated multiple prices: the ex-NGEL core has traded at a median ${n2(HCORE.med)}x since, ${SENSV[2].m} after its own factor (₹${n0(SENSV[2].v)}, ${X.ratingFor(SENSV[2].up)}). Published on the rule; flagged.`, 'Sensitivity only'],
      ],
      derivationSource: `Screener.in (weekly prices; published book values; peers at the ${ASOF_TXT} close); NGEL prices; GAM Research (NTPC.mult.js, NTPC.val.js)`,
      crossNote: `**What the cross-checks tell us.** P/E at ${peMult}x Sep-28E EPS (₹${n2(epsSep28)}) gives ₹${n0(mv('pe').value)}, ${Math.abs(Math.round(mv('pe').vsTarget))}% below the target: NTPC's own median forward P/E since Apr-2021 is ${n1(HPE.med)}x on EPS before one-offs (${n1(HPE_R.med)}x reported), ×${pc1(PE5.pe)}; it values NGEL at its small share of profit rather than at market. The DCF (₹${n0(mv('dcf').value)}) is far below both: a regulated business earning roughly its cost of capital, carrying ₹2.6 lakh cr of debt, with negative free cash flow until the capex peak passes. It says the market price leans on the terminal value and on NGEL, not on near-term cash (DCF section).`,
    }),
    factorTable,
    breakTable,
    { pair: [
      { type: 'line', title: `Forward P/B since Apr-2021: median ${n2(HPB.med)}x; ${n2(sPb.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next year-end book (x, exact)', x: sPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: sPb.map(x => x[1]), fmt: 'n2' }, { name: 'Median', values: sPb.map(() => Math.round(HPB.med * 100) / 100), fmt: 'n2', nolabel: true }], labels: 'extremes', source: 'Screener.in; GAM Research' },
      { type: 'line', title: `Ex-NGEL core P/B since NGEL listed: median ${n2(HCORE.med)}x; ${n2(coreSer.at(-1)[1])}x in Sep-2026`, unit: 'Core forward P/B (x)', x: coreSer.map(x => x[0]), series: [{ name: 'Core (ex-NGEL)', values: coreSer.map(x => x[1]), fmt: 'n2' }], labels: 'all', source: 'Screener.in; NGEL prices; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivities (₹ per share; not the target)', head: ['Change', 'Core multiple', 'Value', 'vs CMP', 'Rating'], rows: [
      ...[...SENSV, ...NGROWS].map(s => [s.k, s.m, `₹${n0(s.v)}`, pc1(s.up), X.ratingFor(s.up)]),
      [`Street median target (₹${n0(medTp)}) on our core book`, `${n2(coreAt(medTp))}x`, `₹${n0(medTp)}`, pc1((medTp / price - 1) * 100), X.ratingFor((medTp / price - 1) * 100)],
      ['What the price implies for the core (NGEL as in the base)', `${n2(coreImplied)}x`, `₹${n0(price)}`, '0%', '–'],
    ], source: 'GAM Research (NTPC.mult.js, NTPC.ctx.js)' } },
    ...require('./NTPC.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./NTPC.part4b') };
