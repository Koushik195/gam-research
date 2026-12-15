// NHPC report, part 4: street view and valuation (street table, P/B derivation with the factor table and the regime-break
// check, forward P/B history, sensitivities). How firm, scenarios and the DCF in part4a; risks in part4b.
const X = require('./NHPC.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, n0, n1, n2, pc1, rup, ASOF_TXT, price, mv, epsSep28, peMult, pbMult, bvSep28, HPB, HPB_RR, HPB_L6, HPB_PRE, HPE, HPE_R, byFy, PB5, PBRR, PBL6, OWNPB, OWNPBRR, PE5, OWNPE, SENSV, PESENS, TROUGH, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, sPb, pbLong, pbImplied, pbTrail, medI } = X;
const k = 1 + PB5.f / 100, fy = byFy.filter(r => r[0] >= 'FY22'), mrow = (r, s) => r.rows.find(x => x.s === s);
const exNava = medI(PB5.rows.filter(r => r.s !== 'NAVA').map(r => r.move)), sjvn = mrow(PB5, 'SJVN');
const nMeth = ST.filter(s => s.method).length, nPb = ST.filter(s => s.method === 'P/B').length;
const bname = s => s.broker.replace(' (retail research)', '');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy/Add/Outperform, ${nHold} Hold, ${nSell} Sell/Reduce/Underperform; targets ₹${n0(tps[0])}-${n0(tps.at(-1))} (median ₹${n0(medTp)}); price-to-book is the most-used method`,
  blocks: [
    { p: `We count ${ST.length} broker views standing on ${ASOF_TXT}. Only one is a full note we read (HDFC Securities, Feb-2026); the rest come from press reports and rating listings. Median target ₹${n0(medTp)}, average ₹${n0(avgTp)}, ${Math.round((medTp / price - 1) * 100)}% above the close; the spread (₹${n0(tps[0])}-${n0(tps.at(-1))}) is wide because the bulls pay for regulated equity nearly doubling by FY28 and the bears for delays, under-recoveries and a full valuation. ${nMeth} disclose a method: ${nPb} use price-to-book on FY28E (JM Financial 1.8x book; Elara 2.0x on what press reports call "regulated equity", although ₹97 ÷ 2.0 = ₹48.5 a share matches book, not NHPC's ~₹32 a share of regulated equity), ICICI Securities a sum of the parts and HDFC Securities 14x FY28E EV/EBITDA. Price-to-book is therefore a plurality, 2 of 4, not a clear majority: the evidence is thin, and we flag it. It is also how the market values NHPC's regulated peers (NTPC, Power Grid), so we use it.` },
    { callout: `**Where we differ:** on the multiple more than on the method. JM's 1.8x and Elara's 2.0x sit near NHPC's post-2023 median (${n2(HPB_RR.med)}x); on the house rule we use ${pbMult}x (its own median since Apr-2021, ${n2(HPB.med)}x, less the sector's ${Math.abs(PB5.f).toFixed(1)}% de-rating). The street median target (₹${n0(medTp)}) is ${n2(medTp / bvSep28)}x our Sep-28E book. We are also below the one street estimate we could verify (FY28E EPS ₹${n2(X.eps[1])} vs HDFC Securities' ₹5.4).` },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The power sector factor, peer by peer (30-Sep-2026 close vs each peer\'s own median; P/B on exact published book)', head: ['Peer', 'P/B now', 'P/B five-year median', 'P/B move', 'Since Jul-2023', 'P/E move', 'EV/EBITDA move'], rows: [
  ...PB5.rows.map(r => { const pe = PE5.rows.find(x => x.s === r.s) || {}; return [shortName(r.s), n2(r.cur), n2(r.med), pc1(r.move), pc1(mrow(PBRR, r.s).move), pe.move != null ? pc1(pe.move) : '–', pe.moveEv != null ? pc1(pe.moveEv) : '–']; }),
  { hl: true, cells: ['**Factor: median of the nine peers**', '', '', `**${pc1(PB5.f)}**`, `**${pc1(PBRR.f)}**`, `**${pc1(PE5.pe)}**`, `**${pc1(PE5.ev)}**`] },
  ['NHPC itself (not used)', n2(OWNPB.cur), n2(OWNPB.med), pc1(OWNPB.move), pc1(OWNPBRR.move), pc1(OWNPE.move), pc1(OWNPE.moveEv)],
], source: `P/B: weekly NSE closes from 1-Oct-2021 ÷ the latest book value per share published by each date (Screener.in), NSE close 30-Sep-2026 (asof-peers); GAM Research (NHPC.mult.js, same method as NTPC.mult.js and POWERGRID.mult.js). P/E and EV/EBITDA: tools/authoring/sector-factor.js on the PLAYBOOK §7c power set, NHPC excluded (−6.40% / −1.50%). Without Nava (+60%) the P/B factor is ${pc1(exNava)}; SJVN, the only other hydro PSU, is ${pc1(sjvn.move)}.` } };

const breakTable = { exhibit: { type: 'table', title: 'Regime-break check (sensitivity, flagged; not the base)', head: ['Window', 'NHPC forward P/B (median)', 'Same-window peer move', 'Multiple', 'Value', 'Rating'], rows: [
  ['Base: since Apr-2021', `${n2(HPB.med)}x (${HPB.n} points)`, pc1(PB5.f), SENSV[0].m, `₹${n0(SENSV[0].v)}`, X.ratingFor(SENSV[0].up)],
  ['Since the power/PSU re-rating (from 1-Jul-2023)', `${n2(HPB_RR.med)}x (${HPB_RR.n} points; before it ${n2(HPB_PRE.med)}x)`, pc1(PBRR.f), SENSV[1].m, `₹${n0(SENSV[1].v)}`, X.ratingFor(SENSV[1].up)],
  ['Last six months (from 1-Apr-2026; not the rule)', `${n2(HPB_L6.med)}x (${HPB_L6.n} points)`, pc1(PBL6.f), SENSV[2].m, `₹${n0(SENSV[2].v)}`, X.ratingFor(SENSV[2].up)],
], source: 'Screener.in weekly prices and published book values; GAM Research (NHPC.mult.js). 1-Dec decision: regime breaks are published on the rule as written, with the post-break window as a sensitivity and a flag.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, just below today's price; ${rating}, and even the post-2023 window only gives ₹${n0(SENSV[1].v)}`,
  blocks: [
    ...streetBlocks('NHPC', {
      rating, noOurEps: true,
      streetIntro: 'The most-used disclosed method is **price-to-book** on FY28E (JM Financial 1.8x, Elara 2.0x). We do the same, on the house rule, rolled to Sep-28E book (half FY28E, half FY29E), on consolidated owners\' book after minorities.',
      street: ST.map(s => [`${bname(s)} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.method || 'n.d.', rup((s.multiple || '').split(' (')[0] || '–'), rup(s.on || '–'), rup(s.thesis || 'Not available (press report)')]),
      ourThesis: `Same method; ${pbMult}x from NHPC's own history less the sector's de-rating, not 1.8-2.0x`,
      streetSource: D.street.sources.join('; ') + '. * = press report, summary or rating listing, not verified against the note; n.d. = not disclosed.',
      derivationTitle: `Our multiple: ${pbMult}x Sep-28E book (₹${n2(bvSep28)}) = ₹${n1(pbMult * bvSep28)}, rounded to {{dcf.tp|inr}}`,
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward multiple since Apr-2021, on the street\'s method, adjusted only by how far the sector has moved against its own five-year median; P/B rounded to 0.05x. No growth uplift, no blend.',
      derivation: [
        ['1. Trough and turnaround checks', `Book value rose every year; forward EPS before one-offs never fell below half the prior three-year peak (${TROUGH.map(t => `${t.y} ${Math.round(t.ratio * 100)}%`).join(', ')}); NHPC has made a profit every year: no turnaround.`, 'Full window since Apr-2021'],
        ['2. Own forward P/B since Apr-2021', `Median ${n2(HPB.med)}x (${HPB.n} points; 25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x), price ÷ next year-end book. Yearly medians: ${fy.map(r => `${r[0]} ${n2(r[1])}x`).join(', ')}.`, `${n2(HPB.med)}x`],
        ['3. Power sector P/B factor (nine peers, five years, exact book)', `Peers trade a median ${Math.abs(PB5.f).toFixed(2)}% below their own five-year median P/B (table below; NHPC excluded, its own move ${pc1(OWNPB.move)})`, `${n2(HPB.med)}x × ${k.toFixed(4)} = ${n2(HPB.med * k)}x → **${pbMult}x**`],
        ['4. Book, Sep-28E', 'Half FY28E + half FY29E consolidated book per share to owners (minorities excluded)', `₹${n2(bvSep28)} × ${pbMult}x = ₹${n1(pbMult * bvSep28)} → **{{dcf.tp|inr}}**`],
        ['5. Listed holdings', 'None. NHDC, Chenab Valley, Ratle and the other subsidiaries are unlisted and sit in consolidated book after minorities; no sum of the parts needed', 'Nil'],
        ['6. Exceptional items', `Book is barely affected; the P/E cross-check uses EPS before one-offs (${n1(HPE.med)}x; ${n1(HPE_R.med)}x on reported EPS)`, 'Sensitivity rows below'],
        ['7. Regime break (1-Dec decision)', `Since the Jul-2023 re-rating NHPC's median is ${n2(HPB_RR.med)}x, but the peers have fallen ${Math.abs(PBRR.f).toFixed(1)}% against their own post-2023 medians, so the same rule gives ${SENSV[1].m}`, `₹${n0(SENSV[1].v)}: same rating; flagged`],
      ],
      derivationSource: `Screener.in (weekly prices; published book values; peers at the ${ASOF_TXT} close); GAM Research (NHPC.mult.js, NHPC.val.js)`,
      crossNote: `**What the cross-checks tell us.** P/E at ${peMult}x Sep-28E EPS (₹${n2(epsSep28)}) gives ₹${n0(mv('pe').value)}, ${Math.abs(Math.round(mv('pe').vsTarget))}% above the target: NHPC's own median forward P/E since Apr-2021 is ${n1(HPE.med)}x on EPS before one-offs, less the sector's 6.4% de-rating. The DCF gives ₹${n0(mv('dcf').value)}, less than half the price, because the group earns below its cost of capital until the new plants pay (next chapter). Neither changes the rating; both say the stock is not cheap.`,
    }),
    factorTable,
    breakTable,
    { pair: [
      { type: 'line', title: `Forward P/B since Apr-2021: median ${n2(HPB.med)}x; ${n2(sPb.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next year-end book (x, exact)', x: sPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: sPb.map(x => Math.round(x[1] * 100) / 100), fmt: 'n2' }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(HPB.med * 100) / 100, text: `Median ${n2(HPB.med)}x` }, { v: pbMult, text: `Our target: ${pbMult}x` }], source: 'Screener.in; GAM Research (NHPC.mult.js)' },
      { type: 'line', title: 'Forward P/B since FY17: 0.7-1.1x until mid-2023, then a re-rating to ~2.7x', unit: 'Price ÷ next year-end book (x)', x: pbLong.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbLong.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', yearTicks: true, yearStep: 2, source: 'Screener.in; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivities (₹ per share; not the target)', head: ['Change', 'Multiple', 'Value', 'vs CMP', 'Rating'], rows: [
      ...[...SENSV, ...PESENS].map(s => [s.k, s.m, `₹${n0(s.v)}`, pc1(s.up), X.ratingFor(s.up)]),
      [`Street median target (₹${n0(medTp)}) on our Sep-28E book`, `${n2(medTp / bvSep28)}x`, `₹${n0(medTp)}`, pc1((medTp / price - 1) * 100), X.ratingFor((medTp / price - 1) * 100)],
      ['What the price implies on our Sep-28E book', `${n2(pbImplied)}x (trailing ${n2(pbTrail)}x)`, `₹${n2(price)}`, '0%', '–'],
    ], source: 'GAM Research (NHPC.mult.js, NHPC.ctx.js). P/E rows on Sep-28E EPS. The post-2023 P/E row is a flag: NHPC\'s P/E ran to 30-44x in 2024 on depressed earnings.' } },
    ...require('./NHPC.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./NHPC.part4b') };
