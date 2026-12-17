// PVR INOX report, part 5: the street and the valuation (EV/EBITDA before Ind AS 116 on Sep-28E, the street's method; multiple
// derived from the stock's own forward EV/EBITDA since 1-Apr-2024 and the widened peer set's move over the same window;
// reported-basis EV/EBITDA and DCF as cross-checks; scenarios; sensitivity rows; peers).
const X = require('./PVRINOX.ctx');
const { ratingFor } = require('../../src/ratings');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, mv, HEV, HEV23, HEV25, HREP, HEVfy, sectorEv, sens, kEv, drW, MEDW, P, USED, CONS, MED, QSR, RET, HOT, EXCL, ALL, shortName, groupOf, evMULT, repMULT, evALT, weeks,
  preSep28, repSep28, bankNetCashSep28, leasesSep28, evAt, rating, ST, latest, medTp, medMult, nBuy, ASOF_TXT, evNow, evPreSepNow, evRepSepNow, SP, rawTp, rawUp, buyMult, sellMult, FM, pre } = X;
const FC = X.fwdEvChart.filter(x => x[0] >= X.WIN);
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const up = v => (v / price - 1) * 100, sr = (view, what, v) => [view, what, n0(v), pc1(up(v)), ratingFor(up(v))];
const exact = HEV.med * kEv, exactTp = evAt(exact), grp = (arr, name) => `${name}: ${arr.map(s => `${shortName(s)} ${pc1(drW[s])}`).join(', ')}`;
const turns = ratingFor(up(exactTp)) !== rating;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} standing notes are positive; median target ₹${n0(medTp)}, on ${n1(medMult)}x EBITDA after rent`,
  blocks: [
    { p: `Ten houses had targets standing on ${ASOF_TXT}, all published after the Q1FY27 results: from ₹${n0(Math.min(...latest.map(s => s.tp)))} (Motilal Oswal, Neutral) to ₹${n0(Math.max(...latest.map(s => s.tp)))} (Nuvama). The median is ₹${n0(medTp)} (${pc1(up(medTp))} against the close of ₹${n2(price)}). Six disclose a method and all six use EV/EBITDA before Ind AS 116, at 8.5x to 10x of FY28E to Sep-28E EBITDA (median ${n1(medMult)}x). Four targets (Elara, ICICI Securities, Nirmal Bang, Nuvama) are known to us only from dated press summaries. Three notes are dated after the buyback approval of 31-Aug-2026, and two of those after the press reports of 7-Sep-2026 on the anonymous allegations.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Detail'], wide: [1], rows: D.critiques.map(r => [`**${r.view}**`, rup(r.detail)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sensRows = [
  sr('Multiple before rounding to the half-turn', `${n1(HEV.med)}x × ${kEv.toFixed(3)} = ${n2(exact)}x instead of ${evMULT.base}x`, exactTp),
  sr('Consumer discretionary peers only (QSR, retail, hotels)', `${pc1(sens.consumer)} → ${evALT.consumer}x`, evAt(evALT.consumer)),
  sr('Media peers only', `${pc1(sens.media)} → ${evALT.media}x`, evAt(evALT.media)),
  sr('QSR only / hotels only', `${pc1(sens.qsr)} / ${pc1(sens.hotels)} → ${evALT.qsr}x / ${evALT.hotels}x`, evAt(evALT.qsr)),
  sr('Retail only', `${pc1(sens.retail)} → ${evALT.retail}x`, evAt(evALT.retail)),
  sr('Zee and TV Today added back (excluded as trough-distorted)', `${pc1(sens.exZee)} → ${evALT.exZee}x`, evAt(evALT.exZee)),
  sr('Peers against their five-year medians (not the same window)', `${pc1(sens.five)} → ${evALT.five}x`, evAt(evALT.five)),
  sr('Own window from Apr-2023 (first weeks after the merger; forward year FY25, a slump), same-window peer move', `Own median ${n1(HEV23.med)}x, peers ${pc1(sens.w23)} → ${evALT.w23}x`, evAt(evALT.w23)),
  sr('Own window from Apr-2025 only, same-window peer move', `Own median ${n1(HEV25.med)}x, peers ${pc1(sens.w25)} → ${evALT.w25}x`, evAt(evALT.w25)),
  sr('No sector move', `${n1(HEV.med)}x → ${evALT.noMove}x`, evAt(evALT.noMove)),
  sr('Street multiple on our numbers: Motilal Oswal 8.5x', `8.5x our Sep-28E EBITDA after rent (₹${n0(preSep28)} cr)`, evAt(8.5)),
  sr(`Street multiple on our numbers: median ${n1(medMult)}x`, `${n1(medMult)}x, same basis`, evAt(medMult)),
  sr('Street multiple on our numbers: ICICI Direct and Nirmal Bang 10x', '10x, same basis', evAt(10)),
  sr('The multiple the market pays today', `${n1(evPreSepNow)}x Sep-28E EBITDA after rent held for a year`, evAt(evPreSepNow)),
];
const nSell = sensRows.slice(1, 10).filter(r => r[4] === 'SELL').length, nHold = sensRows.slice(1, 10).filter(r => r[4] === 'HOLD').length, nBuyS = sensRows.slice(1, 10).filter(r => r[4] === 'BUY').length;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EBITDA after rent gives {{dcf.tp|inr}}; the market pays ${n1(evPreSepNow)}x and the street ${n1(medMult)}x`,
  blocks: [
    { h: 'How the street values PVR INOX' },
    { p: `Every broker that discloses a method values the company on EV/EBITDA with EBITDA taken before Ind AS 116 (after rent) and net debt taken without lease liabilities. We use the same method on the same basis, on Sep-28E (half FY28E, half FY29E) for a 12-month target. EBITDA after rent excludes other income, as the brokers' does. The reported basis (EBITDA before rent, with lease liabilities of ₹${n0(leasesSep28)} cr counted as debt) is shown as a cross-check with its own multiple derived the same way. **P/E is not usable:** the company lost money in FY24 and FY25 and FY26 profit is about half one-off gain; the house forward-P/E function returns ${n0(FM.median)}x on that history.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest dated note per broker, standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EBITDA (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.press ? ' – press summary' : ''}`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on, s.mult ? n0(evAt(s.mult)) : '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA, pre-Ind AS 116**', `**${evMULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A good business in a good year, priced above the multiple our rule gives once consumer and media multiples have fallen by a quarter'] },
    ], source: 'Broker PDFs and dated press summaries as listed in deep.json. "At our EBITDA" applies each disclosed multiple to our Sep-28E EBITDA after rent and our Sep-28E net cash before leases.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window (structural break)', `INOX Leisure merged into PVR from 1-Jan-2023; FY23 is a hybrid year, FY21-22 were Covid years and the share count rose from 6.1 cr to 9.8 cr. FY24 is the first full merged year, so the window starts on 1-Apr-2024: ${weeks} weekly closes to ${ASOF_TXT}. Because that is less than five years, the peers' move is measured over the same window (§7c)`, 'Window: 1-Apr-2024 to 30-Sep-2026'],
      ['2. Own forward EV/EBITDA (used)', `EV = price × shares + net debt before leases (latest March balance sheet public; from 24-Sep-2026 the post-buyback share count and ₹300 cr more debt) ÷ the next full year's EBITDA before Ind AS 116 and other income (company figures to FY26; FY27E-28E ours). Median ${n1(HEV.med)}x, 25th-75th percentile ${n1(HEV.p25)}-${n1(HEV.p75)}x, range ${n1(HEV.min)}-${n1(HEV.max)}x. By forward year: on FY26 EBITDA ${n1(HEVfy(2026).med)}x, on FY27E ${n1(HEVfy(2027).med)}x, on FY28E ${n1(HEVfy(2028).med)}x. Now: ${n1(evNow.pre)}x FY28E`, `**Starting point: ${n1(HEV.med)}x**`],
      ['3. Trough check', 'No forward year\'s EBITDA is below half its previous three-year high (FY25\'s ₹393 cr is 55% of FY24\'s ₹712 cr), so no weeks are excluded', 'No adjustment'],
      ['4. Sector move (same window)', `No cinema chain of comparable size is listed, so the thin-peer rule applies and we use the full widened set of ${USED.length} names: trailing EV/EBITDA (Screener, leases in EV) on ${ASOF_TXT} vs each name's median since 1-Apr-2024. ${grp(QSR, 'QSR')}. ${grp(RET, 'Retail')}. ${grp(HOT, 'Hotels')}. ${grp(MED, 'Media')}. Median ${pc1(sectorEv)}. Excluded: ${EXCL.map(s => `${shortName(s)}${drW[s] != null ? ` (${pc1(drW[s])})` : ''}`).join(', ')}; reasons under the peer table`, `× ${kEv.toFixed(3)}`],
      ['5. Growth vs the street', `Our Sep-28E EBITDA after rent is ₹${n0(preSep28)} cr; the three brokers with FY28E estimates have ₹1,240-1,395 cr`, 'No adjustment (§7c); see sensitivity'],
      ['6. Returns vs cost of capital', 'Company-basis ROCE 10.2% in FY26, −0.3% in FY25, excluding merger goodwill; our discount rate is {{dcf.ke|n1}}%', 'No adjustment (§7c)'],
      ['7. Result (nearest half-turn)', `${n1(HEV.med)}x × ${kEv.toFixed(3)} = ${n2(exact)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(preSep28)} cr**`],
      ['8. Bull / bear', `75th / 25th percentile with the move (${n1(HEV.p75)}x / ${n1(HEV.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
      ['9. Reported basis (cross-check)', `Same EV plus lease liabilities ÷ reported EBITDA: median ${n1(HREP.med)}x (${n1(HREP.p25)}-${n1(HREP.p75)}x) × ${kEv.toFixed(3)}; now ${n1(evNow.rep)}x FY28E`, `${repMULT.base}x (bull ${repMULT.bull}x, bear ${repMULT.bear}x)`],
    ], source: `Screener.in prices to ${ASOF_TXT}; company presentations (EBITDA before Ind AS 116, net debt, lease liabilities); GAM estimates for FY27-28E; peers' Screener EV/EBITDA series` } },
    { exhibit: { type: 'table', title: 'Target build (base case, ₹ crore)', head: ['Part', 'Metric', 'Multiple', 'Value (₹ cr)', '₹ per share'], wide: [0], rows: [
      ...SP.map(p => [p.name, p.metric != null ? n0(p.metric) : '–', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.value / shares)]),
      ['Memo: net cash before leases at Sep-28E (rows 2 + 3)', '', '', n0(bankNetCashSep28), n1(bankNetCashSep28 / shares)],
      { hl: true, cells: [`**Equity value / target (₹${n2(rawTp)} before rounding to ₹5)**`, '', '', `**${n0(V.sotp.equity)}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n2(shares)} cr shares after the buyback. Unrounded upside ${pc1(rawUp)}. ${turns ? `The rating turns on rounding the multiple to the half-turn: at the unrounded ${n2(exact)}x the value is ₹${n0(exactTp)} (${pc1(up(exactTp))}), a ${ratingFor(up(exactTp))}; the SELL line is ${n2(sellMult)}x.` : 'The rating does not turn on rounding.'} Rounding the target to ₹5 does not change it.` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA (after rent): median ${n1(HEV.med)}x since Apr-2024; ${n1(evNow.pre)}x now`, unit: 'EV before leases ÷ next full-year EBITDA before Ind AS 116 (x)', x: FC.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: FC.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }, { v: Math.round(HEV.med * 10) / 10, text: `Median since Apr-2024: ${n1(HEV.med)}x`, color: '#8c8c8c' }], source: 'Screener.in weekly prices; company EBITDA before Ind AS 116; FY27-28E GAM estimates.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA after rent (target)', 'EV/EBITDA, reported basis', 'DCF', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), Math.round(medTp), Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA after rent (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA before Ind AS 116**', '**Target**', `Sep-28E EBITDA after rent ₹${n0(preSep28)} cr; net cash before leases ₹${n0(bankNetCashSep28)} cr`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['EV/EBITDA, reported basis', 'Cross-check', `Sep-28E reported EBITDA ₹${n0(repSep28)} cr; net debt incl. leases ₹${n0(leasesSep28 - bankNetCashSep28)} cr`, `${repMULT.base}x (bull ${repMULT.bull}x, bear ${repMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E (net new leases as capex), discount rate {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**How to read this.** The rule gives ${evMULT.base}x and ₹${n0(rawTp)}, ${n1(Math.abs(rawUp))}% below the price, which is a SELL by less than one percentage point. ${turns ? `Before rounding the multiple (${n2(exact)}x) it would be ₹${n0(exactTp)} and a HOLD. ` : ''}The two cross-checks point in opposite directions: the reported basis gives ₹${n0(mv('ev').value)}, the DCF ₹${n0(mv('dcf').value)}, because the DCF assumes FY26-like margins for fifteen years, with no year like FY25. Of the nine alternative derivations in the table below, ${nSell} give a SELL, ${nHold} a HOLD and ${nBuyS} a BUY. **We publish what the rule gives, a SELL at {{dcf.tp|inr}}, and say plainly that it is a marginal one:** the stock is not expensive against its own history (${n1(evNow.pre)}x against a median of ${n1(HEV.med)}x); it is expensive only once the ${n0(Math.abs(sectorEv))}% fall in consumer and media multiples since April 2024 is applied to it. An investor who thinks cinema should not follow that de-rating should read the "no sector move" row.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)', 'vs CMP', 'Rating it would imply'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, sub-sets of the peer set, other windows and street multiples are shown, not added to the base. Values before rounding to ₹5, on base-case EBITDA and net cash. A since-2021 window is not shown: pre-merger PVR is not comparable.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${evMULT.bull}x (75th percentile, with the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA after rent ₹${pre.map(n0).join(' / ')} cr; ${evMULT.base}x Sep-28E EBITDA of ₹${n0(preSep28)} cr.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${evMULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research. The range is wide because the 75th percentile of the stock\'s own multiple (weeks valued on FY26 EBITDA, when the price was higher and the forward year had not yet been earned) is far above its median.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net debt incl. lease liabilities at Mar-27 (negative = debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months)**', '**₹{{dcf.blend.methods.2.value|n1}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. The engine discounts at one rate: beta 0.85 sets it at ~11.6%, our cost of capital with lease liabilities at about a third of enterprise value. Reported EBITDA margin fades to 32%; capex incl. net new leases to 14% of revenue.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'r / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'The widened peer set: EV/EBITDA now against the median since April 2024', head: ['Company', 'Group', 'Market value (₹ cr)', 'EV/EBITDA (x)', 'Median since Apr-2024 (x)', 'vs median', 'ROE'], rows: ALL.map(s => P[s]).filter(Boolean).map(p => [shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), groupOf(p.symbol), n0(p.mcapCr), p.evEbitda != null ? n1(p.evEbitda) : '–', MEDW[p.symbol] ? n1(MEDW[p.symbol]) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing EV/EBITDA (leases in EV) at the NSE close on ${ASOF_TXT}; medians 1-Apr-2024 to ${ASOF_TXT}. Excluded: ${EXCL.map(s => rup(D.peers.excluded[s])).join(' ')}` } },
  ],
};

module.exports = { street, valuation };
