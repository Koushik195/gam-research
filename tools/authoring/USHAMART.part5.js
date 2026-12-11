// Usha Martin report, part 5: street view and valuation (derivation, window and peer-subset sensitivities, DCF, peers).
const X = require('./USHAMART.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNR, OWNW, OWNP, byFY, fwdNow, P, dr5, drP, med5, SET, PIPES, EE_SET, EXP_SET, sector5, sectorP, sectorEv, subsets, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, medTp, epsCagr, epsCoreB, PEERS, EXCLUDED, coreTroughs, plEpsSep } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return `${+dd}-${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street is thin and bullish: two Buys (PL ₹594, Anand Rathi ₹620), both on ~25x`,
  blocks: [
    { p: rup(`Two brokers had current notes on 30-Sep-2026. Prabhudas Lilladher initiated at Buy (Rs570, 24-Jun-2026) and raised its target to Rs594 after Q1FY27 (30-Jul-2026), applying 25x one-year-forward P/E to Sep-28E EPS (~Rs${n1(plEpsSep)}); it argues the stock deserves far more than its 10-year median (10.1x) and its post-steel-sale average (13.8x) because ROCE is approaching 20%. Anand Rathi initiated at Buy (Rs620) on 14-Sep-2026; its method is not in the public summary. The median target, Rs${n0(medTp)}, is ${pc((medTp / price - 1) * 100)} above the 30-Sep price. ${D.street.older}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  ['**Base: forward-P/E median since Apr-2021 (EPS before one-offs) × five-year peer move (Bharat Wire + steel pipes)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Reported EPS (house forwardMedian)', `${n1(OWNR.med)}x × ${k.toFixed(3)}`, `${ALT.reported}x`, n0(altTp.reported), up(altTp.reported)],
  ['Every weekly close instead of every fifth', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.allWeekly}x`, n0(altTp.allWeekly), up(altTp.allWeekly)],
  ['Post-break window: since Apr-2023 × same-window peer move (regime break, flagged)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  ['Steel-pipes set only (WELCORP.ctx.js seven)', `${n1(OWN.med)}x × ${(1 + subsets.pipes / 100).toFixed(3)}`, `${ALT.pipes}x`, n0(altTp.pipes), up(altTp.pipes)],
  ['Natural peer only: Bharat Wire Ropes', `${n1(OWN.med)}x × ${(1 + subsets.bharat / 100).toFixed(3)}`, `${ALT.bharat}x`, n0(altTp.bharat), up(altTp.bharat)],
  ['Capital-goods set instead (BHEL.ctx.js six)', `${n1(OWN.med)}x × ${(1 + subsets.capgoods / 100).toFixed(3)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  [`Engineering exporters (${EXP_SET.map(shortName).join(', ')})`, `${n1(OWN.med)}x × ${(1 + subsets.exporters / 100).toFixed(3)}`, `${ALT.exporters}x`, n0(altTp.exporters), up(altTp.exporters)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['The street\'s multiple (PL 25x) on our EPS', '25x', '25x', n0(altTp.street), up(altTp.street)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; fair value, not a bargain`,
  blocks: [
    ...streetBlocks('USHAMART', {
      rating,
      streetIntro: 'The broker that discloses a method (PL) uses **P/E on Sep-28E EPS** (25x). We use the same method and basis: one consolidated P/E on Sep-28E EPS (half FY28E, half FY29E). The "At our EPS" column applies the broker\'s multiple to our EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, /^P\/E/.test(s.method || '') ? 'P/E' : (s.method || 'n.d.'), s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A good, deleveraged rope franchise growing EPS ~12% a year; we pay its own median multiple adjusted for the sector, which leaves little upside',
      streetSource: 'PL notes (24-Jun-2026, 30-Jul-2026, PDFs); Trendlyne research-report list (Anand Rathi, older notes); n.d. = method not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since Apr-2021 on the house grid, on EPS before one-offs, adjust it by how far the peers\' P/E sits against their own five-year medians at 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; other windows and peer groups are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid, EPS before one-offs): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by forward year ${[2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. Trough years: ${coreTroughs.length ? coreTroughs.join(', ') : 'none'}`, `Starting point: ${n1(OWN.med)}x`],
        ['2. One-offs and windows', `Reported-EPS median (house forwardMedian; trough years ${FM.troughYears.join(', ') || 'none'}) is ${n1(OWNR.med)}x. Regime break: the stock re-rated from ~3-7x (FY22-23 forward years) to 20x+ as debt went and ROCE reached ~20%; since Apr-2023 the median is ${n1(OWNP.med)}x (peers' same-window move ${pc1(sectorP)})`, 'Rule window kept (1-Dec rule); post-Apr-2023 = flagged sensitivity'],
        ['3. Sector move (five-year)', `Natural set has one usable name (Bharat Wire Ropes); widened to the value-added steel-products set of WELCORP.ctx.js. P/E vs own five-year median on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector5)}. Usha Martin itself ${pc1(dr5.USHAMART)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS before one-offs ₹${n1(epsCoreB)} (FY26) to ₹${n1(F.eps[2])} (FY29E), ~${Math.round(epsCagr)}% a year`, `${peMult}x is ~${n1(peMult / Math.max(epsCagr, 1))}x growth: full for a ~12% grower`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Usha Martin ${n1(P.USHAMART.pe)}x`, 'Above Bharat Wire and the pipe median; below the capital-goods names'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.2|pct}} in FY29E against a ${n1(V.ke)}% cost of equity; ROCE ~20%`, 'Earns above its cost of capital; supports a premium to the pre-2023 multiples'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); AR FY26 (one-offs); WELCORP.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is Usha Martin's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}). The DCF (₹${n0(dcfR)}) is much lower: at a ${n1(V.ke)}% cost of equity, ~10% revenue growth fading to 7% and a 20% margin, cash flows support ~${Math.round(dcfR / price * 100)}% of today's price. The market (and the street's 25x) is paying for growth well beyond our 15-year path or for a lower discount rate.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per WELCORP.ctx.js and BHEL.ctx.js plus Bharat Wire Ropes' } },
    { callout: `**Rating flag (regime break).** Usha Martin's forward P/E went from ~4x in 2021 to 20x+ from 2023, a re-rating that came with the end of the steel debt. The since-Apr-2021 median (${n1(OWN.med)}x) blends the two regimes; the post-Apr-2023 window gives ${ALT.postBreak}x (₹${n0(altTp.postBreak)}, ${up(altTp.postBreak)}), still a HOLD. Peer choice matters more: the steel-pipes set alone gives ₹${n0(altTp.pipes)} (${up(altTp.pipes)}); Bharat Wire alone or capital goods give ₹${n0(altTp.bharat)}-${n0(altTp.capgoods)}. We publish on the rule: HOLD.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move; that percentile sits in the 2021-22 pre-re-rating years, so the bear case also assumes the market goes back to valuing it as a leveraged steel-linked company) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'Revenue, trailing (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'USHAMART' ? '**Usha Martin**' : shortName(p.symbol) + (SET.includes(p.symbol) ? '' : p.symbol === 'JINDALSAW' ? ' (excluded)' : ' (sensitivity)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (Bharat Wire standalone); base set = Bharat Wire Ropes + WELCORP.ctx.js steel-pipes set. Not used: ${Object.entries(EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
