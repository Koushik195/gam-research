// Carborundum Universal report, part 5: street view and valuation (derivation, window and subset sensitivities, segment SoTP
// check, DCF, peers).
const X = require('./CARBORUNIV.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNR, OWNW, OWNP, byFY, fwdNow, P, dr5, med5, SET, EE_SET, EXP_SET, sector5, sectorP, sectorEv, subsets, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, segEps, PLM, sotp, mv, rating, ST, latest, medTp, epsCagr, epsCoreB, PEERS, EXCLUDED, coreTroughs } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return `${+dd}-${mon}-${y.slice(2)}`; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street is thin and cautious: one current note (PL Hold, ₹${n0(medTp)}), already below the price`,
  blocks: [
    { p: rup(`Coverage of CUMI is thin. The only broker note with a disclosed method that we found between May and Sep-2026 is Prabhudas Lilladher's: Reduce at Rs986 after Q4FY26 (16-May-2026), upgraded to Hold at Rs1,072 after Q1FY27 (10-Aug-2026), valuing Abrasives at 35x, Ceramics at 41x and Electrominerals at 15x Mar-28E EPS (a blended ~34x). By 30-Sep the price (Rs${n0(price)}) was 17% above that target. ${D.street.older}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  ['**Base: forward-P/E median since Apr-2021 (EPS before exceptional items) × five-year peer move (Grindwell + capital goods)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Reported EPS, house forwardMedian (FY26 dropped as a trough year)', `${n1(OWNR.med)}x × ${k.toFixed(3)}`, `${ALT.reported}x`, n0(altTp.reported), up(altTp.reported)],
  ['Every weekly close instead of every fifth', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.allWeekly}x`, n0(altTp.allWeekly), up(altTp.allWeekly)],
  ['Since Apr-2023 × same-window peer move (window with depressed EPS: flagged, sensitivity only)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  ['Natural peer only: Grindwell Norton', `${n1(OWN.med)}x × ${(1 + subsets.grindwell / 100).toFixed(3)}`, `${ALT.grindwell}x`, n0(altTp.grindwell), up(altTp.grindwell)],
  ['Capital-goods set only (BHEL.ctx.js six)', `${n1(OWN.med)}x × ${(1 + subsets.capgoods / 100).toFixed(3)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  [`Engineering exporters (${EXP_SET.map(shortName).join(', ')})`, `${n1(OWN.med)}x × ${(1 + subsets.exporters / 100).toFixed(3)}`, `${ALT.exporters}x`, n0(altTp.exporters), up(altTp.exporters)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`PL's segment P/Es on our Sep-28E segment EPS (Abrasives ₹${n1(segEps.ab)} × ${PLM.ab}x, Ceramics ₹${n1(segEps.ce)} × ${PLM.ce}x, EMD ₹${n1(segEps.em)} × ${PLM.em}x)`, `${n1(X.sotpPe)}x implied`, '–', n0(sotp), up(sotp)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the recovery is priced in`,
  blocks: [
    ...streetBlocks('CARBORUNIV', {
      rating,
      streetIntro: 'The broker that discloses a method (PL) uses **P/E on Mar-28E EPS**, segment by segment. We use one consolidated P/E on Sep-28E EPS (half FY28E, half FY29E), because the stock\'s own valuation history exists only at the consolidated level, and show PL\'s segment multiples on our numbers as a cross-check. The "At our EPS" column applies each broker\'s multiple to our EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'Indian business recovering and overseas losses being cut; we pay the stock\'s own median multiple adjusted for the sector, which leaves little upside',
      streetSource: 'PL notes (16-May-2026, 10-Aug-2026, PDFs); Trendlyne research-report list (older notes); n.d. = method not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since Apr-2021 on the house grid, on EPS before exceptional items (material in FY25-26), adjust it by how far the peers\' P/E sits against their own five-year medians at 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; other windows and peer groups are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid, EPS before exceptional items): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by forward year ${[2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. Trough years on this basis: ${coreTroughs.length ? coreTroughs.join(', ') : 'none'}`, `Starting point: ${n1(OWN.med)}x`],
        ['2. One-offs and windows', `Reported-EPS median (house forwardMedian, which drops FY26 as a trough: ${FM.troughYears.join(', ') || 'none'}) is ${n1(OWNR.med)}x. FY25-26 forward multiples (${n1(byFY(2025).med)}x and ${n1(byFY(2026).med)}x) sit on EPS depressed by overseas losses, not on a re-rating; since Apr-2023 the median is ${n1(OWNP.med)}x`, 'Rule window kept; post-Apr-2023 = flagged sensitivity'],
        ['3. Sector move (five-year)', `Natural set has one usable name (Grindwell Norton); widened to the capital-goods set of BHEL.ctx.js. P/E vs own five-year median on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector5)}. CUMI itself ${pc1(dr5.CARBORUNIV)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS before exceptional items ₹${n1(epsCoreB)} (FY26) to ₹${n1(F.eps[2])} (FY29E), ~${Math.round(epsCagr)}% a year, largely from closing loss-makers and margin recovery`, `${peMult}x is ~${n1(peMult / Math.max(epsCagr, 1))}x growth: full`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; CUMI ${n1(P.CARBORUNIV.pe)}x (on reported EPS)`, 'Above Grindwell even on recovered EPS'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.2|pct}} in FY29E against a ${n1(V.ke)}% cost of equity`, 'Returns below cost of equity until FY29E'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); PL (FY25-26 adjusted PAT); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is CUMI's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}). PL's segment multiples on our Sep-28E segment earnings give ₹${n0(sotp)}. The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower: at a ${n1(V.ke)}% cost of equity, ~₹400 cr a year of capex and margins fading to 17%, cash flows support well under half of today's price. The market is paying for a long ceramics and advanced-materials runway that our DCF does not assume.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js plus Grindwell Norton' } },
    { callout: `**Rating flag.** The base gives {{dcf.upside|chg}}, just above the −5% SELL line. On reported EPS (${ALT.reported}x, ₹${n0(altTp.reported)}) or with Grindwell alone as the peer (₹${n0(altTp.grindwell)}) the answer would be a SELL; on the capital-goods set alone (₹${n0(altTp.capgoods)}) or the since-Apr-2023 window (₹${n0(altTp.postBreak)}, flagged because those years carry depressed EPS) it would be higher. We publish on the rule: HOLD, close to the line.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Segment margins Abrasives 8% → 10.5%, Ceramics 20.5% → 21.5%, EMD 8% → 10%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'CARBORUNIV' ? '**Carborundum Universal**' : shortName(p.symbol) + (SET.includes(p.symbol) ? '' : ' (sensitivity)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; base set = Grindwell Norton + BHEL.ctx.js capital-goods set. Not used: ${Object.entries(EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
