// POWERGRID report, part 4: street view and valuation (street table, P/B derivation with the factor table and the regime-
// break check, forward P/B history, sensitivities). How firm, scenarios and the DCF in part4a; risks in part4b.
const X = require('./POWERGRID.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, n0, n1, n2, pc1, rup, ASOF_TXT, price, mv, epsSep28, peMult, pbMult, bvSep28, HPB, HPB_RR, HPB_L6, HPB_PRE, HPE, HPE_R, byFy, PB5, PBRR, PBL6, OWNPB, OWNPBRR, PE5, OWNPE, MULT, SENSV, PESENS, TROUGH, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, sPb, pbLong, pbImplied, pbTrail } = X;
const k = 1 + PB5.f / 100, fy = byFy.filter(r => r[0] >= 'FY22'), mrow = (r, s) => r.rows.find(x => x.s === s);
const nMeth = ST.filter(s => s.method).length, nPb = ST.filter(s => s.method === 'P/B').length;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nHold} Hold/Neutral, ${nSell} Reduce; targets ₹${n0(tps[0])}-${n0(tps.at(-1))} (median ₹${n1(medTp)}); price-to-book on FY28E book is the method`,
  blocks: [
    { p: `We count ${ST.length} broker views standing on ${ASOF_TXT}; four are full notes we read (MOSL, PL, ICICI Direct, Kotak's summary), the rest press reports, summaries or aggregator listings. Median target ₹${n1(medTp)}, average ₹${n0(avgTp)}, ${Math.round((medTp / price - 1) * 100)}% above the close. ${nMeth} disclose a method: ${nPb} use price-to-book on FY28E book (MOSL 2.5x, PL 2.7x, Geojit 2.4x), ICICI Direct 17x FY28E P/E, Antique 9x FY28E EV/EBITDA (March) and Kotak a sum of the parts. After Q1FY27 the full notes cut: PL from ₹346 to ₹331, Kotak from ₹295 to ₹285, Geojit cut its multiple from 2.9x to 2.4x; MOSL stayed Neutral at ₹302. The bull case rests on the order book and a capitalisation ramp; the bear case (Kotak, MOSL) on three years of flat profit and lower returns on bid projects.` },
    { callout: `**Where we differ:** on the multiple and, less, on earnings. The street's 2.4-2.7x on FY28E book is above anything Power Grid traded at before mid-2023 and close to its 2024 peak; on the house rule we use ${pbMult}x (its own median since Apr-2021, ${n2(HPB.med)}x, less the sector's ${Math.abs(PB5.f).toFixed(1)}% de-rating). The street median target (₹${n1(medTp)}) is ${n2(medTp / bvSep28)}x our Sep-28E book. Our EPS is 4-6% below the verified notes because we do not assume the Q1FY27 shortfall reverses.` },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The power sector factor, peer by peer (30-Sep-2026 close vs each peer\'s own median; P/B on exact published book)', head: ['Peer', 'P/B now', 'P/B five-year median', 'P/B move', 'Since Jul-2023', 'P/E move', 'EV/EBITDA move'], rows: [
  ...PB5.rows.map(r => { const pe = PE5.rows.find(x => x.s === r.s) || {}; return [shortName(r.s), n2(r.cur), n2(r.med), pc1(r.move), pc1(mrow(PBRR, r.s).move), pe.move != null ? pc1(pe.move) : '–', pe.moveEv != null ? pc1(pe.moveEv) : '–']; }),
  { hl: true, cells: ['**Factor: median of the nine peers**', '', '', `**${pc1(PB5.f)}**`, `**${pc1(PBRR.f)}**`, `**${pc1(PE5.pe)}**`, `**${pc1(PE5.ev)}**`] },
  ['Power Grid itself (not used)', n2(OWNPB.cur), n2(OWNPB.med), pc1(OWNPB.move), pc1(OWNPBRR.move), pc1(OWNPE.move), `${pc1(OWNPE.moveEv)}*`],
], source: 'P/B: weekly NSE closes from 1-Oct-2021 ÷ the latest book value per share published by each date (Screener.in), NSE close 30-Sep-2026 (asof-peers); GAM Research (POWERGRID.mult.js, same method as NTPC.mult.js). P/E and EV/EBITDA: tools/authoring/sector-factor.js on the PLAYBOOK §7c power set, Power Grid excluded (−6.40% / −1.50%). * Overstated: Screener\'s trailing EBITDA for Power Grid is depressed by the FY26 regulatory-deferral reversal.' } };

const breakTable = { exhibit: { type: 'table', title: 'Regime-break check (sensitivity, flagged; not the base)', head: ['Window', 'Power Grid forward P/B (median)', 'Same-window peer move', 'Multiple', 'Value', 'Rating'], rows: [
  ['Base: since Apr-2021', `${n2(HPB.med)}x (${HPB.n} points)`, pc1(PB5.f), SENSV[0].m, `₹${n0(SENSV[0].v)}`, X.ratingFor(SENSV[0].up)],
  ['Since the power/PSU re-rating (from 1-Jul-2023)', `${n2(HPB_RR.med)}x (${HPB_RR.n} points; before it ${n2(HPB_PRE.med)}x)`, pc1(PBRR.f), SENSV[1].m, `₹${n0(SENSV[1].v)}`, X.ratingFor(SENSV[1].up)],
  ['Last six months (from 1-Apr-2026; not the rule)', `${n2(HPB_L6.med)}x (${HPB_L6.n} points)`, pc1(PBL6.f), SENSV[2].m, `₹${n0(SENSV[2].v)}`, X.ratingFor(SENSV[2].up)],
], source: 'Screener.in weekly prices and published book values; GAM Research (POWERGRID.mult.js). 1-Dec decision: regime breaks are published on the rule as written, with the post-break window as a sensitivity and a flag.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, about today's price; HOLD, and the street's 2.4-2.7x needs the 2024 re-rating to hold`,
  blocks: [
    // Engine workaround: streetBlocks' heading strips ' India Ltd' from the name, leaving 'Power Grid Corporation of'.
    ...streetBlocks('POWERGRID', {
      rating,
      streetIntro: `The majority of brokers that disclose a method value Power Grid on **price-to-book** (MOSL, PL, Geojit: 2.4-2.7x FY28E book). We do the same, on the house rule, rolled to Sep-28E book (half FY28E, half FY29E). ICICI Direct's 17x FY28E P/E is the one earnings-based target among the full notes.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.method || 'n.d.', rup((s.multiple || '').split(' (')[0] || '–'), rup(s.on || '–'), rup(s.thesis || 'Not available (press report)')]),
      ourThesis: `Same method; ${pbMult}x from Power Grid's own history less the sector's de-rating, not 2.4-2.7x`,
      streetSource: D.street.sources.join('; ') + '. * = press report, summary or aggregator, not verified against the note; n.d. = not disclosed.',
      derivationTitle: `Our multiple: ${pbMult}x Sep-28E book (₹${n2(bvSep28)}) = ₹${n0(pbMult * bvSep28)}, rounded to {{dcf.tp|inr}}`,
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward multiple since Apr-2021, on the street\'s method, adjusted only by how far the sector has moved against its own five-year median; P/B rounded to 0.05x. No growth uplift, no blend with the stock\'s own de-rating.',
      derivation: [
        ['1. Trough and turnaround checks', `Book value rose every year; forward EPS before one-offs never fell below half the prior three-year peak (${TROUGH.map(t => `${t.y} ${Math.round(t.ratio * 100)}%`).join(', ')}). ROE stayed 15-19%: no turnaround.`, 'Full window since Apr-2021'],
        ['2. Own forward P/B since Apr-2021', `Median ${n2(HPB.med)}x (${HPB.n} points; 25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x), price ÷ next year-end book. Yearly medians: ${fy.map(r => `${r[0]} ${n2(r[1])}x`).join(', ')}.`, `${n2(HPB.med)}x`],
        ['3. Power sector P/B factor (nine peers, five years, exact book)', `Peers trade a median ${Math.abs(PB5.f).toFixed(2)}% below their own five-year median P/B (table below; Power Grid excluded, its own move ${pc1(OWNPB.move)})`, `${n2(HPB.med)}x × ${k.toFixed(4)} = ${n2(HPB.med * k)}x → **${pbMult}x**`],
        ['4. Book, Sep-28E', `Half FY28E + half FY29E consolidated book per share (no minorities)`, `₹${n2(bvSep28)} × ${pbMult}x = ₹${n1(pbMult * bvSep28)} → **{{dcf.tp|inr}}**`],
        ['5. Listed holdings', 'Only 15% of PGInvIT (~₹1 a share), already in book at fair value. No sum of the parts needed', 'Nil'],
        ['6. Exceptional items', `Book is barely affected; the P/E cross-check uses EPS before one-offs (${n1(HPE.med)}x; ${n1(HPE_R.med)}x on reported EPS)`, 'Sensitivity rows below'],
        ['7. Regime break (1-Dec decision)', `Since the Jul-2023 re-rating Power Grid's median is ${n2(HPB_RR.med)}x, but the peers have fallen ${Math.abs(PBRR.f).toFixed(1)}% against their own post-2023 medians, so the same rule gives ${SENSV[1].m}`, `₹${n0(SENSV[1].v)}: same rating; flagged`],
      ],
      derivationSource: `Screener.in (weekly prices; published book values; peers at the ${ASOF_TXT} close); GAM Research (POWERGRID.mult.js, POWERGRID.val.js)`,
      crossNote: `**What the cross-checks tell us.** P/E at ${peMult}x Sep-28E EPS (₹${n2(epsSep28)}) gives ₹${n0(mv('pe').value)}, ${Math.abs(Math.round(mv('pe').vsTarget))}% below the target: Power Grid's own median forward P/E since Apr-2021 is ${n1(HPE.med)}x on EPS before one-offs, less the sector's 6.4% de-rating. The DCF gives ₹${n0(mv('dcf').value)}: at a 9.1% cost of capital a business earning ~9% on its capital is worth about its capital, roughly half today's price. Both say the same thing as the P/B: the price already pays for the growth the order book promises.`,
    }).map(x => (x.h && /^How the street values /.test(x.h) ? { ...x, h: 'How the street values Power Grid' } : x)),
    factorTable,
    breakTable,
    { pair: [
      { type: 'line', title: `Forward P/B since Apr-2021: median ${n2(HPB.med)}x; ${n2(sPb.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next year-end book (x, exact)', x: sPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: sPb.map(x => Math.round(x[1] * 100) / 100), fmt: 'n2' }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(HPB.med * 100) / 100, text: `Median ${n2(HPB.med)}x` }, { v: pbMult, text: `Our target: ${pbMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; actual book, GAM estimates for forecast years' },
      { type: 'line', title: 'Forward P/B since FY17: 1.1-2x until mid-2023, then a re-rating to ~3x', unit: 'Price ÷ next year-end book (x)', x: pbLong.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbLong.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', yearTicks: true, yearStep: 2, source: 'Screener.in; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivities (₹ per share; not the target)', head: ['Change', 'Multiple', 'Value', 'vs CMP', 'Rating'], rows: [
      ...[...SENSV, ...PESENS].map(s => [s.k, s.m, `₹${n0(s.v)}`, pc1(s.up), X.ratingFor(s.up)]),
      [`Street median target (₹${n1(medTp)}) on our Sep-28E book`, `${n2(medTp / bvSep28)}x`, `₹${n1(medTp)}`, pc1((medTp / price - 1) * 100), X.ratingFor((medTp / price - 1) * 100)],
      ['What the price implies on our Sep-28E book', `${n2(pbImplied)}x (trailing ${n2(pbTrail)}x)`, `₹${n1(price)}`, '0%', '–'],
    ], source: 'GAM Research (POWERGRID.mult.js, POWERGRID.ctx.js). P/E rows on Sep-28E EPS.' } },
    ...require('./POWERGRID.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./POWERGRID.part4b') };
