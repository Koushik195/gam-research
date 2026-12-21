// SJVN report, part 4: street view and valuation (street table, P/B derivation with the factor table and the regime-break
// check, forward P/B history, sensitivities). How firm, scenarios and the DCF in part4a; risks in part4b.
const X = require('./SJVN.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, n0, n1, n2, pc1, ASOF_TXT, price, mv, epsSep28, peMult, pbMult, bvSep28, HPB, HPB_RR, HPB_L6, HPB_PRE, HPE, HPE_R, byFy, PB5, PBRR, PBL6, OWNPB, OWNPBRR, PE5, OWNPE, SENSV, PESENS, FM, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, sPb, pbLong, pbImplied, pbTrail, pbFwd, medI } = X;
const k = 1 + PB5.f / 100, fy = byFy.filter(r => r[0] >= 'FY22'), mrow = (r, s) => r.rows.find(x => x.s === s);
const exNava = medI(PB5.rows.filter(r => r.s !== 'NAVA').map(r => r.move)), nhpc = mrow(PB5, 'NHPC');
const rup = s => String(s).replace(/Rs ?/g, '₹'), bname = s => s.broker.replace(' (retail)', '');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nSell} Reduce; targets ₹${n0(tps[0])}-${n0(tps.at(-1))} (median ₹${n0(medTp)}); price-to-book is the most-used method`,
  blocks: [
    { p: `Coverage is thin. We count ${ST.length} broker views standing on ${ASOF_TXT}; HDFC Securities and Monarch Networth are notes we read in full; Elara's Aug-2026 update and JM Financial's views come from press reports (we read Elara's Feb-2026 note in full). Median target ₹${n0(medTp)}, average ₹${n0(avgTp)}, ${Math.round((medTp / price - 1) * 100)}% above the close. Three of four are Buy, but two of those targets are older than the weak Q1FY27 and Buxar Unit-2's delay, and the one Buy updated after Q1 (Elara) cut its target from ₹120 to ₹106. JM Financial has been negative all year (Sell ₹67 in April, ₹68 in June, Reduce ₹67 in August). **Method:** HDFC Securities uses 2.0x FY28E book; Elara a sum of the parts that is ~60% a 2.0x P/B on FY28E regulated equity (₹14,200 cr) plus 12x FY28E EV/EBITDA on renewables; Monarch averages 15x P/E and 10x EV/EBITDA on Sep-27E; JM does not disclose. Two of the three disclosed methods anchor on book, so we use P/B, as for NHPC, NTPC and Power Grid. It is a thin majority and we flag it.` },
    { callout: `**Where we differ:** on earnings more than on the method. The Buy targets need EPS of ₹5-8 in FY28E (we have ₹${n2(X.eps[1])}) and 2.0x book; our ${pbMult}x is SJVN's own median since Apr-2021 (${n2(HPB.med)}x) less the sector's ${Math.abs(PB5.f).toFixed(1)}% de-rating. The street median target (₹${n0(medTp)}) is ${n2(medTp / bvSep28)}x our Sep-28E book, above anything SJVN has traded at outside the 2023-25 rally.` },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The power sector factor, peer by peer (30-Sep-2026 close vs each peer\'s own median; P/B on exact published book)', head: ['Peer', 'P/B now', 'P/B five-year median', 'P/B move', 'Since Jul-2023', 'P/E move', 'EV/EBITDA move'], rows: [
  ...PB5.rows.map(r => { const pe = PE5.rows.find(x => x.s === r.s) || {}; return [shortName(r.s), n2(r.cur), n2(r.med), pc1(r.move), pc1(mrow(PBRR, r.s).move), pe.move != null ? pc1(pe.move) : '–', pe.moveEv != null ? pc1(pe.moveEv) : '–']; }),
  { hl: true, cells: ['**Factor: median of the nine peers**', '', '', `**${pc1(PB5.f)}**`, `**${pc1(PBRR.f)}**`, `**${pc1(PE5.pe)}**`, `**${pc1(PE5.ev)}**`] },
  ['SJVN itself (not used)', n2(OWNPB.cur), n2(OWNPB.med), pc1(OWNPB.move), pc1(OWNPBRR.move), pc1(OWNPE.move), pc1(OWNPE.moveEv)],
], source: `P/B: weekly NSE closes from 1-Oct-2021 ÷ the latest book value per share published by each date (Screener.in), NSE close 30-Sep-2026 (asof-peers); GAM Research (SJVN.mult.js, same method as NHPC.mult.js and NTPC.mult.js). P/E and EV/EBITDA: tools/authoring/sector-factor.js on the PLAYBOOK §7c power set, SJVN excluded (−5.40% / 0.00%, reproduced). Without Nava (+60%) the P/B factor is ${pc1(exNava)}; NHPC, the other hydro PSU, is ${pc1(nhpc.move)}.` } };

const breakTable = { exhibit: { type: 'table', title: 'Regime-break check (sensitivity, flagged; not the base)', head: ['Window', 'SJVN forward P/B (median)', 'Same-window peer move', 'Multiple', 'Value', 'Rating'], rows: [
  ['Base: since Apr-2021', `${n2(HPB.med)}x (${HPB.n} points)`, pc1(PB5.f), SENSV[0].m, `₹${n0(SENSV[0].v)}`, X.ratingFor(SENSV[0].up)],
  ['Since the power/PSU re-rating (from 1-Jul-2023) — FLAG', `${n2(HPB_RR.med)}x (${HPB_RR.n} points)`, pc1(PBRR.f), SENSV[1].m, `₹${n0(SENSV[1].v)}`, X.ratingFor(SENSV[1].up)],
  ['Before the re-rating only (Apr-2021 to Jun-2023; not the rule)', `${n2(HPB_PRE.med)}x (${HPB_PRE.n} points)`, pc1(PB5.f), SENSV[2].m, `₹${n0(SENSV[2].v)}`, X.ratingFor(SENSV[2].up)],
  ['Last six months (from 1-Apr-2026; not the rule)', `${n2(HPB_L6.med)}x (${HPB_L6.n} points)`, pc1(PBL6.f), SENSV[3].m, `₹${n0(SENSV[3].v)}`, X.ratingFor(SENSV[3].up)],
], source: 'Screener.in weekly prices and published book values; GAM Research (SJVN.mult.js). 1-Dec decision: regime breaks are published on the rule as written, with the post-break window as a sensitivity and a flag.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating} on the house rule; the rating rests on a median that mixes two very different regimes`,
  blocks: [
    ...streetBlocks('SJVN', {
      rating, noOurEps: true,
      streetIntro: 'Two of the three brokers that disclose a method anchor on **price-to-book** (HDFC Securities 2.0x FY28E book; Elara 2.0x FY28E regulated equity inside a sum of the parts). We use P/B on the house rule, rolled to Sep-28E book (half FY28E, half FY29E), on consolidated owners\' book.',
      street: ST.map(s => [`${bname(s)} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.method || 'n.d.', rup(s.multiple || '–'), rup(s.on || '–'), rup(s.thesis || '–')]),
      ourThesis: `P/B like the majority; ${pbMult}x from SJVN's own history less the sector's de-rating; EPS below most of the street`,
      streetSource: D.street.sources + ' * = press report (Elara\'s method and estimates from its Feb-2026 note); n.d. = not disclosed.',
      derivationTitle: `Our multiple: ${pbMult}x Sep-28E book (₹${n2(bvSep28)}) = ₹${n1(pbMult * bvSep28)}, rounded to {{dcf.tp|inr}}`,
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward multiple since Apr-2021, on the street\'s method, adjusted only by how far the sector has moved against its own five-year median; P/B rounded to 0.05x. No growth uplift, no blend.',
      derivation: [
        ['1. Trough and turnaround checks', `Book value rose every year, so no P/B trough. No turnaround: SJVN's earnings fell (EPS ₹4.19 in FY21, ₹1.63 in FY26); what changed in 2023-24 was the multiple. For the P/E cross-check FY26 is a trough year (forward EPS ₹1.63 < half of FY23's ₹3.46) and is left out (${FM.troughYears.join(', ')}).`, 'Full window since Apr-2021'],
        ['2. Own forward P/B since Apr-2021', `Median ${n2(HPB.med)}x (${HPB.n} points; 25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x), price ÷ next year-end book. Yearly medians: ${fy.map(r => `${r[0]} ${n2(r[1])}x`).join(', ')}.`, `${n2(HPB.med)}x`],
        ['3. Power sector P/B factor (nine peers, five years, exact book)', `Peers trade a median ${Math.abs(PB5.f).toFixed(2)}% below their own five-year median P/B (table below; SJVN excluded, its own move ${pc1(OWNPB.move)})`, `${n2(HPB.med)}x × ${k.toFixed(4)} = ${n2(HPB.med * k)}x → **${pbMult}x**`],
        ['4. Book, Sep-28E', 'Half FY28E + half FY29E consolidated book per share to owners', `₹${n2(bvSep28)} × ${pbMult}x = ₹${n1(pbMult * bvSep28)} → **{{dcf.tp|inr}}**`],
        ['5. Subsidiaries and listed holdings', 'None listed. SGEL, SJVN Thermal and the Nepal companies are wholly owned and sit in consolidated book; an SGEL IPO is not assumed', 'Nil'],
        ['6. Exceptional items', `Book is barely affected; the P/E cross-check uses EPS before one-offs (${n1(HPE.med)}x; ${n1(HPE_R.med)}x on reported EPS)`, 'Sensitivity rows below'],
        ['7. Regime break (1-Dec decision)', `SJVN traded at ${n2(HPB_PRE.med)}x before Jul-2023 and ${n2(HPB_RR.med)}x after; the base median sits between. The post-break window with the peers' same-window move (${pc1(PBRR.f)}) gives ${SENSV[1].m}`, `₹${n0(SENSV[1].v)}: flagged`],
      ],
      derivationSource: `Screener.in (weekly prices; published book values; peers at the ${ASOF_TXT} close); GAM Research (SJVN.mult.js, SJVN.val.js)`,
      crossNote: `**What the cross-checks tell us.** P/E at ${peMult}x Sep-28E EPS (₹${n2(epsSep28)}) gives ₹${n0(mv('pe').value)}, in line with the target: SJVN's own median forward P/E since Apr-2021 is ${n1(HPE.med)}x on EPS before one-offs (FY26 left out as a trough), less the sector's 5.4% de-rating. The DCF gives ₹${n0(mv('dcf').value)}, a third of the price, because the group earns well below its cost of capital until Arun-3, Luhri-I and Sunni Dam run (next chapter). The P/E agrees with the target only because both rest on SJVN's own trading history.`,
    }),
    factorTable,
    breakTable,
    { pair: [
      { type: 'line', title: `Forward P/B since Apr-2021: median ${n2(HPB.med)}x; ${n2(sPb.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next year-end book (x, exact)', x: sPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: sPb.map(x => Math.round(x[1] * 100) / 100), fmt: 'n2' }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(HPB.med * 100) / 100, text: `Median ${n2(HPB.med)}x` }], source: 'Screener.in; GAM Research (SJVN.mult.js)' },
      { type: 'line', title: 'Forward P/B since FY17: below 1x until mid-2023, then a four-fold re-rating and half of it back', unit: 'Price ÷ next year-end book (x)', x: pbLong.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbLong.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', yearTicks: true, yearStep: 2, source: 'Screener.in; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivities (₹ per share; not the target)', head: ['Change', 'Multiple', 'Value', 'vs CMP', 'Rating'], rows: [
      ...[...SENSV, ...PESENS].map(s => [s.k, s.m, `₹${n0(s.v)}`, pc1(s.up), X.ratingFor(s.up)]),
      [`Street median target (₹${n0(medTp)}) on our Sep-28E book`, `${n2(medTp / bvSep28)}x`, `₹${n0(medTp)}`, pc1((medTp / price - 1) * 100), X.ratingFor((medTp / price - 1) * 100)],
      ['What the price implies on our Sep-28E book', `${n2(pbImplied)}x (FY27E ${n2(pbFwd)}x, trailing ${n2(pbTrail)}x)`, `₹${n2(price)}`, '0%', '–'],
    ], source: 'GAM Research (SJVN.mult.js, SJVN.ctx.js). P/E rows on Sep-28E EPS. The post-2023 P/E row is a flag: SJVN\'s forward P/E ran to 40-60x in 2024-25 on depressed earnings.' } },
    ...require('./SJVN.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./SJVN.part4b') };
