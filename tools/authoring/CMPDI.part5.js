// CMPDI report, part 5: street view and valuation (own forward P/E since 1-Apr-2026 x the government consultants' same-window move,
// thin-history flag, sensitivities, EV/EBITDA and DCF cross-checks, peers).
const X = require('./CMPDI.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc1, rup, sd, ASOF_TXT, price, b, PEW, PEL, PE5, PEJ, FM, fwdNow, sepNow, trailPe, P, drW, dr5, medW, med5, BASE, MINE, sectorW, sectorEvW, subsets, k, kEv, kx, shortName, peerPeMed, peerPeMin, peerPeMax, peerEvMed,
  MULT, ALT, altTp, epsSep, EVW, evMULT, evNow, mv, rating, ratingAt, ST, HD, medTp, medTpAll, epsCagr, PEERS, monthly, hiPx, loPx, epsBy, ISSUE, TRE0, fwdPe } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc1((t / price - 1) * 100), kf = v => kx(v).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(drW[s])}`;
const dcfV = Math.round(mv('dcf').value);
const MN = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one fundamental Buy (₹${n0(HD.tp)}) and one technical pick; no Hold or Sell found`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'IPO notes (March 2026)', head: ['Broker', 'Date', 'Rating', 'Valuation note'], rows: D.street.ipoNotes.map(r => r.map(rup)), source: rup(D.street.ipoSrc) } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes, the RHP, the annual report and company filings to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street.** HDFC Securities' ₹${n0(HD.tp)} is 23.75x its FY28E EPS of ₹${n1(HD.eps.FY28E)}. Our FY28E EPS is ₹{{F.eps.1|n2}} (slower growth as Coal India's output falls), and our multiple is lower: the stock's own median since April is ${n1(PEW.med)}x, and government consultants have de-rated a little over the same months. On our EPS, HDFC's 23.75x would give ₹${n0(altTp.street)}. With one fundamental note, the "street median" is that note; we show it, but it is not a consensus.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since 1-Apr-2026 × same-window move of the government consultants**', `${n1(PEW.med)}x × ${k.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('Window from listing (30-Mar-2026) × same-window move', `${n1(PEL.med)}x × ${kf(subsets.listing)}`, ALT.listing, altTp.listing),
  row('Window from 1-May-2026 (first month after listing left out) × same-window move', `${n1(PE5.med)}x × ${kf(subsets.may)}`, ALT.may, altTp.may),
  row('Own median × the set\'s five-year move (a longer window for the peers than for CMPDI)', `${n1(PEW.med)}x × ${kf(subsets.five)}`, ALT.five, altTp.five),
  row('Peer set: the two consultants only (Engineers India, RITES)', `${n1(PEW.med)}x × ${kf(subsets.consult)}`, ALT.consult, altTp.consult),
  row('Peer set: without RVNL', `${n1(PEW.med)}x × ${kf(subsets.noRvnl)}`, ALT.noRvnl, altTp.noRvnl),
  row('Peer set: the miners (Coal India, NMDC, GMDC)', `${n1(PEW.med)}x × ${kf(subsets.mining)}`, ALT.mining, altTp.mining),
  row('No sector move (own median only; our bull multiple)', `${n1(PEW.med)}x`, ALT.noMove, altTp.noMove),
  row('Own 75th percentile × move', `${n1(PEW.p75)}x × ${k.toFixed(3)}`, ALT.p75, altTp.p75),
  row('Government consultants\' median trailing P/E today, on our Sep-28E EPS', BASE.map(s => `${n1(P[s].pe)}x`).join(', '), ALT.peers, altTp.peers),
  ['HDFC Securities\' 23.75x FY28E on our FY28E EPS', `23.75x × ₹${n1(F.eps[1])}`, '23.75x', n0(altTp.street), up(altTp.street), ratingAt(altTp.street)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    ...streetBlocks('CMPDI', {
      rating,
      streetIntro: 'The one broker with a disclosed fundamental method, HDFC Securities, values CMPDI on **P/E** on FY28E earnings (23.75x base, 25x bull). ICICI Direct\'s IPO review compared the issue price with FY25 P/E (about 18x). We use P/E on Sep-28E earnings (half FY28E, half FY29E). Interest on CMPDI\'s cash is inside EPS, so the cash is not added again.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A captive, cash-rich consultant growing with Coal India\'s and the Ministry\'s budgets at a margin reset lower; EPS about 10% a year; fairly priced',
      streetSource: rup(D.street.src),
      derivationTitle: `Our target multiple: ${peMult}x, and why (thin own history: six months)`,
      derivationIntro: `CMPDI listed on 30-Mar-2026, so it has no five-year history. Under the house rule for recent listings (PLAYBOOK 7c; TATACAP, LGEINDIA) the own window starts after the listing month, on 1-Apr-2026, and runs to ${ASOF_TXT}: ${PEW.n} daily closes. There was no listing premium to skip (the stock opened below the ₹${ISSUE} issue price). Every date in the window has FY28E as its forward year, so the trough rule has nothing to remove. The sector move is measured over the same six months. The house function (every fifth weekly point) gives ${n1(FM.median)}x; we use all daily closes because six months of every fifth point is too few (LGEINDIA precedent).`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E (price ÷ our FY28E EPS of ₹${n2x(epsBy[2028])}) since 1-Apr-2026: median ${n1(PEW.med)}x (${PEW.n} closes; quartiles ${n1(PEW.p25)}x and ${n1(PEW.p75)}x; range ${n1(PEW.min)}-${n1(PEW.max)}x). By month: ${monthly.map(([m, med, p], i) => `${MN[i]} ${n1(med)}x (avg ₹${p})`).join(', ')}`, `Starting point: ${n1(PEW.med)}x`],
        ['2. Sector move (same window)', `Government-owned consultants: trailing P/E on ${ASOF_TXT} vs each name's median since 1-Apr-2026: ${BASE.map(rr).join(', ')}; median ${pc1(sectorW)}`, `${n1(PEW.med)}x × ${k.toFixed(3)} = ${n1(PEW.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers (about 6% from FY26 before back pay); HDFC Securities has +12% in FY28E`, 'No case for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${BASE.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; CMPDI ${n1(trailPe)}x`, `${peMult}x Sep-28E is ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: below the median of the set (${n1(peerPeMed)}x trailing), with a higher margin and ROE than any of them`],
        ['5. Returns and yield (check)', `ROE ${n1(A.roe[b])}% in FY26 vs our ${n1(V.ke)}% cost of equity; {{F.roe.1|pct}} in FY28E; dividend ₹{{F.dps.0|n2}} in FY27E`, `${peMult}x earnings with a ${AS.payout[0]}% payout is a yield of about ${n1(AS.payout[1] / peMult)}% at the target`],
      ],
      derivationSource: `Screener.in daily prices and peers' P/E series to ${ASOF_TXT}; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury) gives ₹${n0(mv('ev').value)}: ${evMult}x is CMPDI's ${n1(EVW.med)}x median one-year-forward EV/EBITDA since 1-Apr-2026 (net of ₹${n0(TRE0)} cr of treasury at March 2026) times the set's ${pc1(sectorEvW)} same-window EV/EBITDA move; the stock is at ${n1(evNow)}x FY28E and the set at ${n1(peerEvMed)}x trailing. The DCF is ₹${n0(dcfV)}, ${Math.round((1 - dcfV / price) * 100)}% below the price: on a ${n1(V.ke)}% cost of equity, ${AS.dcf.terminalGrowth}% terminal growth and a margin fading to ${AS.dcf.fadeMarginTo}%, the cash flows do not support today's multiple, which the market and our rule both set above what steady 6-9% growth is worth. We read that as a reason not to pay more than the rule gives, not as a SELL signal; the rule decides the rating.`,
    }),
    { pair: [
      { type: 'line', title: `Forward P/E on daily closes: ${n1(PEW.min)}x to ${n1(PEW.max)}x since April; ${n1(fwdNow)}x on ${ASOF_TXT}`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: PEW.med, text: `Median since 1-Apr-2026: ${n1(PEW.med)}x` }, { v: peMult, text: `Target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in daily prices; FY26 EPS for 30-31 Mar-2026, GAM FY28E EPS from April' },
      { type: 'hbar', title: `Government consultants: P/E today vs their median since 1-Apr-2026 (median ${pc1(sectorW)})`, unit: '% above (+) or below (−) own median since 1-Apr-2026', x: BASE.map(shortName), series: [{ name: 'Move', values: BASE.map(s => drW[s]), fmt: 'pct' }], labels: 'all', source: 'Screener.in P/E series; NSE closes on 30-Sep-2026' },
    ] },
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in price and P/E series. All rows on our Sep-28E EPS of ₹' + n1(epsSep.base) + ' except the last' } },
    { callout: `**Thin own history: read the target with this in mind.** Six months is a short record, and it includes the climb from ₹${n0(loPx[1])} (${sd(loPx[0])}) to ₹${n0(hiPx[1])} (${sd(hiPx[0])}) and the fall to ₹${n1(price)}; the monthly medians run from ${n1(Math.min(...monthly.map(m => m[1])))}x (April) to ${n1(Math.max(...monthly.map(m => m[1])))}x (July). The rows above move the target between ₹${n0(Math.min(...Object.values(altTp)))} and ₹${n0(Math.max(...Object.values(altTp)))}; ${(() => { const r = Object.values(altTp).map(ratingAt); return `of the ${r.length} rows, ${r.filter(x => x === 'BUY').length} give BUY, ${r.filter(x => x === 'HOLD').length} HOLD and ${r.filter(x => x === 'SELL').length} SELL.`; })()} We publish on the rule (${peMult}x, {{dcf.tp|inr}}, ${rating}) and would revisit the multiple once twelve months of trading exist (April 2027).` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (own 25th percentile since April × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (cash and deposits less government funds held and leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n0(dcfV)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Cost of equity ${n1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%, long-run EBITDA margin ${AS.dcf.fadeMarginTo}%` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹, rounded to the nearest 10): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Government consultants and miners at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median since 1-Apr-26', 'vs that median', '5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const me = p.symbol === 'CMPDI'; return [me ? '**CMPDI**' : shortName(p.symbol), me ? '–' : BASE.includes(p.symbol) ? 'Base' : 'Mining (sensitivity)', n0(p.mcapCr || price * X.shares), p.revenue ? n0(p.revenue) : '–', me ? `${n1(A.ebitdaMargin[b])}%` : p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', me ? n1(PEW.med) + ' (fwd)' : medW[p.symbol] ? n1(medW[p.symbol]) : '–', me ? '–' : drW[p.symbol] != null ? pc1(drW[p.symbol]) : '–', me ? '–' : med5[p.symbol] ? n1(med5[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', me ? `${n1(A.roe[b])}%` : p.roe != null ? p.roe + '%' : '–']; }), source: 'Screener.in (trailing P/E and EV/EBITDA scaled to the NSE close on 30-Sep-2026; FY26 revenue, margin, ROE); CMPDI standalone' } },
  ],
};
function n2x(v) { return (Math.round(v * 100) / 100).toFixed(2); }
module.exports = { street, valuation };
