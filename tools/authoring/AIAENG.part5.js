// AIA Engineering report, part 5: street view and valuation (derivation, window and subset sensitivities, cash split, DCF, peers).
const X = require('./AIAENG.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNC, OWNW, OWNP, byFY, fwdNow, trailPe, P, dr5, drP, med5, SET, EXP_SET, EXP_OK, sector5, sectorP, sectorEv, subsets, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, CASH, mv, rating, ST, latest, medTp, medTpPost, nBuy, nSell, epsCagr, PEERS, EXCLUDED } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return `${+dd}-${mon}-${y.slice(2)}`; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street is positive: ${nBuy} Buys, ${nSell} negative; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Of the ${latest.length} brokers whose latest view before 30-Sep-2026 we found, ${nBuy} rate AIA Buy (ICICI Direct, JM Financial, Axis Capital, Dolat Capital) and ${nSell} negative (Nomura Reduce, Aletheia Capital Sell). Targets run from ₹${n0(Math.min(...latest.map(s => s.tp)))} to ₹${n0(Math.max(...latest.map(s => s.tp)))}; the median is ₹${n0(medTp)} (₹${n0(medTpPost)} for the three set after Q1FY27). Both brokers that disclose a method use P/E on consolidated earnings: ICICI Direct 35x FY28E EPS, JM Financial 35x Sep-28E. By 30-Sep the price (₹${n0(price)}) had fallen 19% from ₹4,776 (7-Aug) and sat below every target except Nomura's. ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  ['**Base: house forward-P/E median since Apr-2021 × five-year capital-goods peer move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['EPS before exceptional items, same grid (§4 one-offs check)', `${n1(OWNC.med)}x × ${k.toFixed(3)}`, `${ALT.core}x`, n0(altTp.core), up(altTp.core)],
  ['Every weekly close instead of every fifth', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.allWeekly}x`, n0(altTp.allWeekly), up(altTp.allWeekly)],
  ['Post-step-up window: since Apr-2023 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  [`Engineering exporters, usable names only (${EXP_OK.map(shortName).join(', ')}; thin)`, `${n1(OWN.med)}x × ${(1 + subsets.exportersOk / 100).toFixed(3)}`, `${ALT.exportersOk}x`, n0(altTp.exportersOk), up(altTp.exportersOk)],
  ['Engineering exporters, all six (incl. distorted names)', `${n1(OWN.med)}x × ${(1 + subsets.exportersAll / 100).toFixed(3)}`, `${ALT.exportersAll}x`, n0(altTp.exportersAll), up(altTp.exportersAll)],
  ['Capital-goods set without CG Power and Cummins (the two re-rated names)', `${n1(OWN.med)}x × ${(1 + subsets.exCgCummins / 100).toFixed(3)}`, `${ALT.exCgCummins}x`, n0(altTp.exCgCummins), up(altTp.exCgCummins)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Business plus cash: core Sep-28E EPS (ex treasury income) at the base multiple + net treasury per share at Mar-28E', `${peMult}x × ₹${n1(CASH.coreEps)} + ₹${n0(CASH.treasPs)}`, `${peMult}x`, n0(CASH.value), up(CASH.value)],
  ['Street multiple on our EPS: 35x Sep-28E (ICICI Direct, JM Financial)', '', '35x', n0(X.tpAt(35)), up(X.tpAt(35))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the price already pays for growth we cannot yet see`,
  blocks: [
    ...streetBlocks('AIAENG', {
      rating,
      streetIntro: 'Brokers value AIA on **P/E** on FY28E or Sep-28E consolidated EPS, treasury income included; four of the six we found do not disclose a method. We use P/E on Sep-28E EPS (half FY28E, half FY29E) and test a "business plus cash" split as a sensitivity. The "At our EPS" column applies each broker\'s multiple to our EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '') + (s.caveat ? ` [${s.caveat}]` : '')]),
      ourThesis: 'Great franchise, flat volume; we pay the stock\'s own long-run multiple adjusted for the sector, which is below today\'s price',
      streetSource: 'ICICI Direct (May-2026 PDF; Aug-2026 via DSIJ), Trade Brains (JM Financial), Investing.com (Axis, Dolat, Aletheia), Moneycontrol via TradingView (Nomura), all to 30-Sep-2026; n.d. = method not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since Apr-2021 on the house grid (forwardMedian), adjust it by how far the capital-goods peers\' P/E sits against their own five-year medians at 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; other windows and peer groups are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by forward year ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, `Starting point: ${n1(OWN.med)}x`],
        ['2. One-offs and windows', `Exceptional items are small: the median on EPS before them is ${n1(OWNC.med)}x. FY23 EPS stepped up 70% (realisation ₹135 → ₹166/kg), so dates in FY22 show 14-19x on EPS the market had not seen; since Apr-2023 the median is ${n1(OWNP.med)}x`, 'Rule window kept; post-Apr-2023 = flagged sensitivity'],
        ['3. Sector move (five-year)', `No usable close peer (Tega: listed Dec-2021, loss in Q1FY27; exporters: only two usable). Capital-goods set (BHEL.ctx.js) vs own five-year median P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector5)}. AIA itself ${pc1(dr5.AIAENG)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS grew from ₹60 (FY21) to ₹${n1(A.eps[b])} (FY26), 18% a year, almost all in FY23; we forecast ~${Math.round(epsCagr)}% a year for FY26-29E`, `${peMult}x is ~${n1(peMult / Math.max(epsCagr, 1))}x growth: expensive`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; AIA ${n1(P.AIAENG.pe)}x`, 'In line with the slower-growing names'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.1|pct}} in FY28E (diluted by cash) against an ${n1(V.ke)}% cost of equity; ROCE ~21%`, 'Good returns on the business; cash drags'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury) gives ₹${n0(mv('ev').value)}: ${evMult}x is AIA's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}). The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is much lower: at an ${n1(V.ke)}% cost of equity and growth fading from ~8% to 6%, cash flows plus cash support about 55% of today's price. The market is pricing a step-up in volume that the DCF does not assume.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Rating flag.** The base gives {{dcf.upside|chg}}, three points below the −5% SELL line. Two honest caveats: the post-Apr-2023 window (after the FY23 step-up in earnings) would give ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}), a HOLD; and the street's 35x on our EPS gives ₹${n0(X.tpAt(35))}. We publish on the house rule. The SELL is a valuation call on a good company: at ₹${n0(price)} the business alone (price less treasury) trades on ~${n1(CASH.peCore)}x Sep-28E core EPS, a growth multiple for a company with flat volume since FY21.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Volume ${n0(X.BL.FY27E.volume)} / ${n0(X.BL.FY28E.volume)} / ${n0(X.BL.FY29E.volume)} t; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'AIAENG' ? '**AIA Engineering**' : shortName(p.symbol) + (SET.includes(p.symbol) ? '' : ' (sensitivity)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; base set per BHEL.ctx.js. Excluded: ${Object.entries(EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
