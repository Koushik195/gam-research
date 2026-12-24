// IRCON report, part 5: street view and valuation (own forward P/E x railway-PSU sector move, trough year, regime-break flag,
// sensitivities, EV/EBITDA and DCF cross-checks, peers).
const X = require('./IRCON.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, rup, sd, sep, ASOF_TXT, price, b, shares, OWN, OWNW, OWNALL, OWNPOST, OWNPRE, OWN24, OWN26, GRIDS, nLow, nHigh, byFY, fwd, fwdNow, sepNow, trailPe, P, dr5, med5, RAIL, CONS, sector5, sectorEv, subsets, k5, shortName, peerPeMed, peerPeMin, peerPeMax, peerEvMed,
  MULT, ALT, altTp, epsSep, EVS, EVSPOST, evMULT, evNow, consEvMin, DCFALT, mv, rating, ratingAt, ST, medTp, nBuy, nHold, nSell, epsCagr, PEERS, buyBelow, sellAbove, troughLine, epsBy, TRE0, saEbitda, FY26 } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const dcfV = Math.round(mv('dcf').value), evV = Math.round(mv('ev').value);
const medPt = fwd.find(x => x[1] === OWN.med);
// PL Capital's method on our numbers: 30x the parent's core profit (core EBITDA less depreciation, after tax) on Sep-28E, plus
// subsidiaries and joint ventures at PL's book value, plus the parent's own cash (management's Rs950 cr).
const PLE = D.street.plEstimates, SAL = FY26.standalone;
const coreEps = (sep(saEbitda) - SAL.depreciation) * (1 - AS.taxRate[1] / 100) / shares, subsPs = PLE.sotp.subsAndJvs / shares, cashPs = PLE.sotp.cash / shares;
const plStyle = Math.round((30 * coreEps + subsPs + cashPs) / 5) * 5;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin coverage, ${nHold} Hold and ${nSell} Sell; median target ₹${n0(medTp)}`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'How the targets have moved', head: ['Broker', 'Date', 'Rating', 'Target (₹)'], rows: D.street.history.map(r => r.map(rup)), source: rup(D.street.src) } },
    { exhibit: { type: 'table', title: 'Other counts of broker views', head: ['Source (date)', 'What it shows'], wide: [1], rows: D.street.aggregates.map(a => [`${a.source} (${sd(a.date)})`, rup(a.text)]), source: 'StockAnalysis (S&P Global poll), as quoted in search results' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: `Broker notes, the annual report and company calls to ${ASOF_TXT}; GAM Research` } },
    { callout: `**Where we differ from the street.** We agree with the direction (Hold and Sell; targets cut for two years) but our target is far lower. PL Capital pays 30x for the parent's contracting profit and adds the subsidiaries and joint ventures at book (₹${n0(PLE.sotp.subsAndJvs)} cr) and own cash; on our numbers that method gives about ₹${n0(plStyle)}. We value the group on its consolidated EPS, which carries the subsidiaries' interest and losses, and the house rule pays ${peMult}x for it, a multiple from Ircon's own history. The gap between ₹${n0(plStyle)} and {{dcf.tp|inr}} is the value of the concessions at book versus what they currently earn, and the regime question discussed below.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since Apr-2021 (FY27 left out) × five-year move of the railway PSUs**', `${n1(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('**Regime break: window from Jul-2023 (after the re-rating) × same-window sector move**', `${n1(OWNPOST.med)}x × ${kx(subsets.post)}`, ALT.post, altTp.post),
  row('**Regime break: window before Jul-2023 × five-year sector move**', `${n1(OWNPRE.med)}x × ${k5.toFixed(3)}`, ALT.pre, altTp.pre),
  row('**Trough year kept (forward year FY27 not left out)**', `${n1(OWNALL.med)}x × ${k5.toFixed(3)}`, ALT.noTrough, altTp.noTrough),
  row('Sampling: every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Sampling: the other four 5-week grids, lowest and highest', `${n1(Math.min(...GRIDS))}x and ${n1(Math.max(...GRIDS))}x × ${k5.toFixed(3)}`, `${ALT.gridLo}-${ALT.gridHi}`, altTp.gridLo).slice(0, 3).concat([`${n0(altTp.gridLo)}-${n0(altTp.gridHi)}`, `${up(altTp.gridLo)} to ${up(altTp.gridHi)}`, `${ratingAt(altTp.gridLo)} / ${ratingAt(altTp.gridHi)}`]),
  row('Peer set: construction contractors (the set in our NCC report)', `${n1(OWN.med)}x × ${kx(subsets.cons)}`, ALT.cons, altTp.cons),
  row('Peer set: railway PSUs plus IRCTC', `${n1(OWN.med)}x × ${kx(subsets.withIrctc)}`, ALT.withIrctc, altTp.withIrctc),
  row('No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row('Window from Apr-2024 × same-window sector move', `${n1(OWN24.med)}x × ${kx(subsets.w24)}`, ALT.w24, altTp.w24),
  row('Since 1-Apr-2026 (also the last twelve months, as FY27 dates are left out) × same-window move', `${n1(OWN26.med)}x × ${kx(subsets.w26)}`, ALT.w26, altTp.w26),
  row('Railway PSUs\' median trailing P/E today, on our Sep-28E EPS', RAIL.map(s => `${n1(P[s].pe)}x`).join(', '), ALT.peers, altTp.peers),
  row('Lowest railway-PSU trailing P/E (RVNL\'s bear convention)', `${shortName(RAIL.find(s => P[s].pe === peerPeMin))} ${n1(peerPeMin)}x`, ALT.peerMin, altTp.peerMin),
  ['PL Capital\'s method on our numbers', `30x parent core EPS of ₹${n1(coreEps)} + subsidiaries and joint ventures at book ₹${n1(subsPs)} + own cash ₹${n1(cashPs)}`, '30x core', n0(plStyle), up(plStyle), ratingAt(plStyle)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x; we read the value as ₹${n0(V.tp)}-${n0(altTp.post)}`,
  blocks: [
    ...streetBlocks('IRCON', {
      rating,
      streetIntro: `Only one broker discloses a method after the Q1FY27 results: PL Capital values Ircon as a sum of the parts, a **P/E** of 30x on the parent's FY28E profit before other income, plus subsidiaries and joint ventures at book and own cash. IDBI Capital's method is not in its public summary. We use P/E on Sep-28E earnings (half FY28E, half FY29E), applied to consolidated EPS, which already carries the subsidiaries, the joint ventures and their debt.`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)}${s.stale ? '; over ten months old' : ''})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A 4% contractor with leveraged, loss-making concessions; consolidated EPS falls by a third in FY27E',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from Ircon's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). The trough rule is applied year by year: the forward years in the window are FY23 (EPS ₹${epsBy[2023].toFixed(2)}), FY24 (₹${epsBy[2024].toFixed(2)}), FY25 (₹${epsBy[2025].toFixed(2)}), FY26 (₹${epsBy[2026].toFixed(2)}), our FY27E (₹${epsBy[2027].toFixed(2)}) and FY28E (₹${epsBy[2028].toFixed(2)}). **FY27E is a trough year:** it is below ₹${troughLine(2027).toFixed(2)}, half of FY24's EPS, so the dates whose forward year is FY27 (Apr-2025 to Mar-2026) are left out. FY28E passes (line ₹${troughLine(2028).toFixed(2)}). EPS was never near zero, so the turnaround rule does not apply.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on the EPS actually reported, FY27 dates left out: median ${n1(OWN.med)}x (${OWN.n} points). The series is two clusters: ${nLow} points below 10x (to mid-2023) and ${nHigh} at 10x or above; the median is the ${medPt ? sd(medPt[0]) : ''} point, at the edge of the old regime. By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x (left out), FY28 ${n1(byFY(2028).med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Railway PSUs: trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${RAIL.map(rr).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ${n1(epsCagr)}% a year FY26-29E on our numbers; FY29E EPS (₹${F.eps[2].toFixed(2)}) is about half of FY24's`, 'No case for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${RAIL.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Ircon ${n1(P.IRCON.pe)}x`, `${peMult}x is far below every peer: the rule prices Ircon as it was priced before 2023`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs our ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY29E`, `${peMult}x earnings is about ${n1(V.tp / F.bvps[1])}x Mar-28E book, for returns half the cost of equity`],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: 'One-year-forward P/E: about 5x to mid-2023, 20-50x since', yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt of about ₹${n0(-F.treasury[1])} cr, which counts project loans, own cash only, mutual funds and the joint ventures at book) gives ₹${n0(evV)}: ${evMult}x is Ircon's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the railway PSUs' ${pc1(sectorEv)} move (${n1(EVSPOST.med)}x since Jul-2023); the stock is at ${n1(evNow)}x FY28E and the railway peers at ${n1(peerEvMed)}x trailing. EBITDA has no trough year, so this check keeps FY27. The DCF is ₹${n0(dcfV)}. It is low mainly because our engine holds working capital at ${Math.round(F.owcPct)}% of revenue (FY26's level on Screener's balance sheet, which counts annuity receivables and construction work in progress); with new revenue needing 15% our replica gives ₹${n0(DCFALT.d15)}, and at 9% ₹${n0(DCFALT.d9)}. All of these are below the share price. We do not blend them into the target.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series. All rows on our Sep-28E EPS of ₹' + n1(epsSep.base) + ' except the last' } },
    { callout: `**A regime break and a trough year: read the target with both in mind.** Ircon's forward P/E was about 5x until mid-2023 and 20-50x since. The rule leaves out the dates whose forward year is FY27, because our FY27E EPS is a trough; those were 40-50x dates, so what remains is almost evenly split between the two regimes and the median lands at the edge of the old one (${n1(OWN.med)}x; ${n1(Math.min(...GRIDS))}-${n1(Math.max(...GRIDS))}x on other grids). We publish on the rule as written (${peMult}x, {{dcf.tp|inr}}, ${rating}). Only the post-2023 window gives a value near the price (${ALT.post}x, ₹${n0(altTp.post)}, ${ratingAt(altTp.post)}); keeping FY27 gives ₹${n0(altTp.noTrough)}; the pre-2023 window ₹${n0(altTp.pre)}. **Which would we underwrite? About ₹${n0(altTp.noTrough)}-${n0(evV)}**, the trough-kept P/E and the EV/EBITDA cross-check: still a SELL. The rule's ₹${n0(V.tp)} needs the market to price Ircon as it did before 2023; the post-2023 multiples were paid for a company with EPS of ₹8-10, rising, and no Ircon-Soma loss of profit. Every reading except the post-2023 window, the peers' multiples and PL Capital's book-value method gives a value below the share price.` },
    { callout: `**Ircon is at a premium to its own history; its peers are not.** Ircon's trailing P/E of ${n1(P.IRCON.pe)}x is ${pc1(dr5.IRCON)} against its own five-year median (${n1(med5.IRCON)}x), while the railway PSUs are ${pc1(sector5)} against theirs: the stock has fallen 65% from its peak, but earnings fell too. We apply no extra adjustment for that; the sector move is the only adjustment the rule allows.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (own 25th percentile × the sector move, the pre-2023 level; RVNL's convention, the lowest railway-PSU P/E, is ${n1(peerPeMin)}x, above our base) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research. Even the bull case is below the share price' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (negative: project loans exceed own cash, mutual funds and joint ventures at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n0(dcfV)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%, long-run EBITDA margin ${AS.dcf.fadeMarginTo}%` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹, rounded to the nearest 10): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Railway PSUs and construction contractors at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'IRCON' ? '**Ircon**' : shortName(p.symbol), p.symbol === 'IRCON' ? '–' : RAIL.includes(p.symbol) ? 'Base (railway PSU)' : CONS.includes(p.symbol) ? 'Construction (sensitivity)' : 'Sensitivity', n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Ircon is not part of the sector move. IRCTC is left out of the base set as in our RailTel and RVNL reports (its P/E history is not usable before May-2024); IRFC is a lender valued on book. The EV/EBITDA bear multiple (${evMULT.bear}x) is the lowest in the construction set (${n1(consEvMin)}x)` } },
  ],
};
module.exports = { street, valuation };
