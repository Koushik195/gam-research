// Thermax report, part 5: street view and valuation (derivation, window and subset sensitivities, Green SOTP check, DCF, peers).
const X = require('./THERMAX.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNC, OWNW, OWNP, byFY, fwdNow, trailPe, P, dr5, drP, med5, SET, sector5, sectorP, sectorEv, subsets, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, GREEN, mv, rating, ST, latest, medTp, medTpPost, nBuy, nSell, epsCagr, PEERS, EE_EXCLUDED } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street is split: ${nBuy} positive, ${nSell} negative; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Of the ${latest.length} brokers whose latest note before 30-Sep-2026 we found, ${nBuy} are positive (ICICI Securities, UBS, Jefferies, Geojit) and ${nSell} negative (MOSL, PL, JM Financial, Kotak, Goldman Sachs). Targets run from ₹${n0(Math.min(...latest.map(s => s.tp)))} to ₹${n0(Math.max(...latest.map(s => s.tp)))}; the median is ₹${n0(medTp)}, and ₹${n0(medTpPost)} for the five notes published after Q1FY27. The three that disclose a method all use P/E on FY28E or Sep-28E: ICICI Securities 55x consolidated FY28E EPS; MOSL 40x Sep-28E on the core business; PL 40x Mar-28E core PAT plus Green Solutions at 5x book. By 30-Sep the price (₹${n0(price)}) had fallen below every target except JM Financial's. ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  ['**Base: house forward-P/E median since Apr-2021 × five-year peer move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['EPS before exceptional items, same grid (§4 one-offs check)', `${n1(OWNC.med)}x × ${k.toFixed(3)}`, `${ALT.core}x`, n0(altTp.core), up(altTp.core)],
  ['Every weekly close instead of every fifth (EPS before one-offs)', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.allWeekly}x`, n0(altTp.allWeekly), up(altTp.allWeekly)],
  ['Post-re-rating window: since Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postRerating}x`, n0(altTp.postRerating), up(altTp.postRerating)],
  ['Peer set with BHEL added (fails the distortion test)', `${n1(OWN.med)}x × ${(1 + subsets.withBhel / 100).toFixed(3)}`, `${ALT.withBhel}x`, n0(altTp.withBhel), up(altTp.withBhel)],
  [`Electrical-only peer (CG Power ${pc1(subsets.electrical)})`, `${n1(OWN.med)}x × ${(1 + subsets.electrical / 100).toFixed(3)}`, `${ALT.electrical}x`, n0(altTp.electrical), up(altTp.electrical)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Green Solutions at 1x FY26 net assets on top (SOTP check)', `${peMult}x × ₹${n1(epsSep.base)} + ₹${n1(GREEN.ps)}`, `${peMult}x`, n0(GREEN.value), up(GREEN.value)],
  ['Green Solutions at PL\'s 5x book on top', `${peMult}x × ₹${n1(epsSep.base)} + 5 × ₹${n1(GREEN.ps)}`, `${peMult}x`, n0(GREEN.pl5x), up(GREEN.pl5x)],
  ['Street multiples on our EPS: 40x Sep-28E (MOSL/PL core) / 55x (ICICI Securities)', '', '40x / 55x', `${n0(X.tpAt(40))} / ${n0(X.tpAt(55))}`, `${up(X.tpAt(40))} / ${up(X.tpAt(55))}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a BUY by one percentage point`,
  blocks: [
    ...streetBlocks('THERMAX', {
      rating,
      streetIntro: 'Brokers value Thermax on **P/E** on FY28E or Sep-28E earnings; two of the three that disclose a method (MOSL, PL) apply it to the business excluding Green Solutions and add Green separately. We use consolidated P/E on Sep-28E EPS (half FY28E, half FY29E) and test the Green Solutions split as a sensitivity. The "At our EPS" column applies each broker\'s multiple to our consolidated EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, /SOTP/.test(s.method) ? 'P/E' : s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '') + (s.caveat ? ` [${s.caveat}]` : '') + (/SOTP/.test(s.method) ? ' [SOTP: P/E on the core]' : '')]),
      ourThesis: 'Legacy losses end, orders are strong; we pay the stock\'s own long-run multiple less the sector de-rating',
      streetSource: 'Broker notes and press reports to 30-Sep-2026 (ICICI Direct, PL, MOSL via investmentguruindia, BusinessToday 31-Jul-2026, Trendlyne, Investing.com); n.d. = method not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since Apr-2021 on the house grid (forwardMedian), adjust it by how far the capital-goods peers\' P/E sits against their own five-year medians at 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; other windows are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by forward year ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, `Starting point: ${n1(OWN.med)}x`],
        ['2. One-offs', `FY24 and FY26 exceptional gains (₹75 cr, ₹61 cr) are ~₹4-5 a share; on EPS before them the median is ${n1(OWNC.med)}x on the same grid (${n1(OWNW.med)}x on every weekly close)`, 'Reported EPS kept; core view = sensitivity'],
        ['3. Sector move (five-year)', `Peers (BHEL.ctx.js set, Thermax excluded) vs their own five-year median P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector5)}. Thermax itself ${pc1(dr5.THERMAX)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS grew from ₹17.3 (FY21) to ₹${n1(A.eps[b])} (FY26), 28% a year from a COVID low; we forecast ~${Math.round(epsCagr)}% for FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: full`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Thermax ${n1(P.THERMAX.pe)}x (Screener) / ${n1(trailPe)}x (owners' EPS)`, 'Second only to CG Power'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.1|pct}} in FY28E against a ${n1(V.ke)}% cost of equity`, 'Returns barely cover the cost of equity'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); annual reports (one-offs); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury) gives ₹${n0(mv('ev').value)}: ${evMult}x is Thermax's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}). The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower: at a ${n1(V.ke)}% cost of equity, 6% terminal growth and an EBITDA margin that never exceeds ~11%, the cash flows support about half of today's price. Like most Indian capital-goods stocks, Thermax's price rests on the multiple, not on cash flows we can see.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Rating flag.** The base gives {{dcf.upside|chg}}, one point above the 15% BUY line. Computing the same median on every weekly close instead of the house grid gives ${ALT.allWeekly}x and ₹${n0(altTp.allWeekly)} (${up(altTp.allWeekly)}), a HOLD. We publish on the house rule, but the honest reading is "BUY at the margin": the stock has to deliver our FY28E margin to earn it. The post-re-rating window (since Apr-2024) would give ₹${n0(altTp.postRerating)}; we do not use it because FY25's 74x priced a green-transition story that has so far lost money.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'THERMAX' ? '**Thermax**' : shortName(p.symbol) + (p.symbol === 'BHEL' ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; set per BHEL.ctx.js. Excluded: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${s} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
