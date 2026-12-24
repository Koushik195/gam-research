// Happy Forgings report, part 5: the street and the valuation (P/E on Sep-28E EPS; EV/EBITDA and DCF cross-checks).
const X = require('./HAPPYFORGE.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, OWN, PEL, PE12, POST, FMh, buckets, sectorW, sectorWAll, sector5, sectorForg, FORG_USED, k, drW, dr5, MEDW, PEERS, USED, EXCL, shortName,
  MULT, SENS, epsSep, evMed, evP25, evMULT, rest, ebitdaSep28, rating, ST, medTp, MO, IS, MN, ASOF_TXT, sepNow, sd, FROM, trailPe } = X;
const r10 = v => Math.round(v / 10) * 10;
const ourAt = m => n0(r10(m * epsSep.base));
const drTxt = s => `${shortName(s)} ${pc(drW[s])}`;
const CONS = D.street.consensus;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys and a Hold; targets ₹${n0(MN.tp)}-${n0(MO.tp)}, median ₹${n0(medTp)}`,
  blocks: [
    { p: `Three houses had notes standing on ${ASOF_TXT}. Motilal Oswal (Buy, ₹${n0(MO.tp)}, 15-Sep-2026) values the stock at ${MO.multiple} Sep-28E EPS of ~₹${n1(MO.tp / 38)}, up from 33x FY28E in its 5-Aug note; it expects revenue, EBITDA and profit to compound at 25%, 28% and 30% over FY26-29. ICICI Securities (Buy, ₹${n0(IS.tp)}, 5-Aug-2026) raised its target from ₹1,750 after a quarter "ahead of our estimates"; its method was not public. MNCL (Hold, ₹${n0(MN.tp)}, 6-Aug-2026) downgraded on the rally: ${MN.multiple} ${MN.on} EPS, "fairly priced". The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} from the ₹${n0(price)} close). The S&P consensus before Q1FY27 was ₹${n0(CONS.avgTp)} (31-Jul-2026): targets rose ~50% in two months as the stock ran.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'GAM Research; company filings; Screener.in prices' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the stock trades at ${n1(sepNow)}x`,
  blocks: [
    { h: 'How the street values Happy Forgings' },
    { p: 'The houses that disclose a method use P/E: Motilal Oswal 38x Sep-28E (33x FY28E in August), MNCL 37x Jun-28E; ICICI Securities used 30x Mar-28E EPS in its Nov-2025 note. We use P/E on Sep-28E EPS (half FY28E, half FY29E). "At our EPS" applies the broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple, s.on, /x$/.test(s.multiple) ? ourAt(parseFloat(s.multiple)) : '–', s.thesis.split('. ')[0].slice(0, 160)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Best margins in the sector, but the price already pays for the order book and a re-rating'] },
    ], source: 'Motilal Oswal (5-Aug and 15-Sep-2026 PDFs); MNCL company update (6-Aug-2026); ICICI Securities via Trendlyne (5-Aug-2026). n.d. = not disclosed.' } },
    { h: `Our multiple: ${MULT.base}x, and how we get there` },
    { exhibit: { type: 'table', title: 'Own one-year-forward P/E by period (price ÷ next full-year EPS, every weekly close)', head: ['Dates', 'Forward year', 'EPS (₹)', 'Weeks', 'Median', 'Range'], rows: buckets.map(x => [x.period, x.fy, n1(x.eps), x.n, `${n1(x.med)}x`, `${n1(x.lo)}-${n1(x.hi)}x`]), source: 'Screener.in weekly prices from listing (27-Dec-2023) and the 30-Sep-2026 NSE close; FY25-26 reported EPS; FY27-28E GAM estimates' } },
    { exhibit: { type: 'table', title: 'Deriving the target multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history (used)', `Listed 27-Dec-2023, so no five-year history. One-year-forward P/E on every weekly close from ${sd(FROM)} (the first six months after listing, median ${n1(X.PEIPO.med)}x, left out as IPO months): median ${n1(OWN.med)}x, 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x (${OWN.n} weeks). No trough years (EPS rose every year). The house forwardMedian on every fifth week gives ${n1(FMh.median)}x`, `Starting point: ${n1(OWN.med)}x`],
      ['2. Sector move, same window', `Auto-component peers' trailing P/E on ${ASOF_TXT} vs their own medians since ${sd(FROM)}: ${USED.map(drTxt).join(', ')}; median ${pc1(sectorW)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${drW[s] == null ? 'n.a.' : pc(drW[s])}: ${D.peers.excluded[s].split(':')[0]})`).join('; ')}; with them ${pc1(sectorWAll)}. Five-year version ${pc1(sector5)}. Happy Forgings itself (${pc(drW.HAPPYFORGE)} vs its own trailing median) left out`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS**`],
      ['4. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: own 25th percentile × the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Growth and returns (not applied)', `EPS CAGR FY26-29E ${n1(X.epsCagrFwd)}% (FY21-26: ${n1(X.epsCagrHist)}%); ROE {{F.roe.2|pct}} in FY29E vs an 11.9% cost of equity. PEG at our multiple ${(MULT.base / X.epsCagrFwd).toFixed(1)}x`, 'Sensitivity only (§7c)'],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; GAM estimates for FY27-28E` } },
    { callout: `**A regime break we flag but do not use.** The stock re-rated in 2026: forward P/E averaged ${n1(X.PE25.med)}x in Apr-2025 to Mar-2026 and ${n1(POST.med)}x since Apr-2026 (range ${n1(POST.min)}-${n1(POST.max)}x), as Q3-Q4FY26 and Q1FY27 beat and the heavy line and data-centre story took hold. At ${n1(sepNow)}x our Sep-28E EPS (${Math.round(trailPe)}x trailing) the price sits above every reading of its own history. Per the house rule for regime breaks we publish on the rule as written and show the post-break window below: even that window, with no sector move, gives ${SENS.postNoMove}x and ₹${ourAt(SENS.postNoMove)}, still a SELL.` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(sepNow)}x Sep-28E now vs a ${n1(OWN.med)}x median`, unit: 'Price ÷ next full-year EPS (x), weekly', x: X.fwdPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x (median ${n1(OWN.med)}x)`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), Math.round(medTp), price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, 11.9%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks say.** EV/EBITDA: the stock's trailing EV/EBITDA median since ${sd(FROM)} (${n1(evMed)}x) × the same ${pc1(sectorW)} move, restated to Sep-28E EBITDA (×${rest.toFixed(2)}: trailing EBITDA is ${Math.round(rest * 100)}% of Sep-28E), gives ${evMULT.base}x and ₹${n0(mv('ev').value)}. The DCF (11.9%, 6% terminal growth) gives ₹${n0(mv('dcf').value)}: the heavy-line capex and the engine's working-capital assumption leave little free cash before FY29. Both sit below the P/E value; none is near the price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Post-break window (since Apr-2026), with the sector move', `Median ${n1(POST.med)}x × ${k.toFixed(3)} = ${SENS.post}x (flagged regime break)`, ourAt(SENS.post)],
      ['Post-break window, no sector move', `${SENS.postNoMove}x`, ourAt(SENS.postNoMove)],
      ['Since listing (IPO months kept)', `Median ${n1(PEL.med)}x → ${SENS.listing}x`, ourAt(SENS.listing)],
      ['Last 12 months only', `Median ${n1(PE12.med)}x → ${SENS.r12}x`, ourAt(SENS.r12)],
      ['Five-year sector move instead of same-window', `${pc1(sector5)} → ${SENS.five}x`, ourAt(SENS.five)],
      ['Forgers as the peer set (Ramkrishna, Craftsman, CIE)', `Same-window move ${pc1(sectorForg)} (${FORG_USED.map(drTxt).join(', ')}) → ${SENS.forg}x`, ourAt(SENS.forg)],
      ['Peer set with Bharat Forge and Gabriel', `${pc1(sectorWAll)} → ${SENS.allPeers}x`, ourAt(SENS.allPeers)],
      ['Motilal Oswal / MNCL multiples', '38x / 37x on our Sep-28E EPS', `${ourAt(38)} / ${ourAt(37)}`],
      ['Price-implied multiple', `₹${n0(price)} ÷ ₹${n1(epsSep.base)}`, `${n1(sepNow)}x`],
    ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, sub-sets and growth views are shown, not used.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|n1}}% / +{{F.salesGrowth.1|n1}}% / +{{F.salesGrowth.2|n1}}%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash at Mar-27 (engine basis)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net cash, so the cost of equity (beta 0.9, 11.9%) is the WACC. The engine\'s Mar-27 net cash is negative because it holds working capital at ~45% of revenue (FY26 basis incl. capital advances).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers (auto components and forgers)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', `vs median since ${sd(FROM)}`, 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'HAPPYFORGE' ? '**Happy Forgings**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : !USED.includes(p.symbol) ? ' (reference)' : ''), n0(p.mcapCr), p.revenue && p.fy === 'FY26' ? n0(p.revenue) : 'n.d.', p.ebitdaMargin != null && p.fy === 'FY26' ? p.ebitdaMargin + '%' : 'n.d.', n1(p.pe), drW[p.symbol] != null ? pc(drW[p.symbol]) : '–', n1(p.evEbitda), p.roe != null && p.fy === 'FY26' ? p.roe + '%' : 'n.d.']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Schaeffler India and CIE Automotive report on December years (n.d.). Market values on Screener's current share counts.` } },
  ],
};

module.exports = { street, valuation };
