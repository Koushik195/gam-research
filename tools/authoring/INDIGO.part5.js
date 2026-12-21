// IndiGo report, part 5: the street and the valuation (EV/EBITDA before forex on Sep-28E with leases as debt, the street's
// EV method; multiple derived from the stock's own forward EV/EBITDA since 1-Apr-2023 and the transport / infrastructure-asset
// set's move over the same window; reported-basis EV/EBITDA and DCF as cross-checks; scenarios; sensitivity rows; peers).
const X = require('./INDIGO.ctx');
const { ratingFor } = require('../../src/ratings');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, mv, HEV, HEV24, HEV21, HREP, HEVfy, sectorEv, sens, kEv, drW, MEDW, P, BASE, NAT, LEI, HOT, EXTRA, ALL, shortName, groupOf, evMULT, repMULT, evALT, weeks,
  fxSep28, repSep28, ndSep28, evAt, rating, ST, latest, medTp, nBuy, ASOF_TXT, evNow, evSepNow, SP, rawTp, rawUp, buyMult, sellMult, FM, exFx, atOurs, f23, troughYears } = X;
const FC = X.fwdEvChart.filter(x => x[0] >= X.WIN);
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const up = v => (v / price - 1) * 100, sr = (view, what, v) => [view, what, n0(v), pc1(up(v)), ratingFor(up(v))];
const exact = HEV.med * kEv, exactTp = evAt(exact), grp = (arr, name) => `${name}: ${arr.map(s => `${shortName(s)} ${pc1(drW[s])}`).join(', ')}`;
const POW = BASE.filter(s => !NAT.includes(s)), atLab = s => (s.basis === 'EBITDA' ? `${s.mult}x our Sep-28E EBITDA before forex` : s.pe ? `${s.pe}x our FY28E EPS` : 'n/a');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} standing notes are positive; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `${latest.length} houses had targets standing on ${ASOF_TXT} in the notes we found: from ₹${n0(Math.min(...latest.map(s => s.tp)))} (PL Capital, Hold) to ₹${n0(Math.max(...latest.map(s => s.tp)))} (Motilal Oswal, Buy). The median is ₹${n0(medTp)} (${pc1(up(medTp))} against the close of ₹${n0(price)}). ${rup(D.street.note)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Detail'], wide: [1], rows: D.critiques.map(r => [`**${r.view}**`, rup(r.detail)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sensRows = [
  sr('Multiple before rounding to the half-turn', `${n2(HEV.med)}x × ${kEv.toFixed(3)} = ${n2(exact)}x instead of ${evMULT.base}x`, exactTp),
  sr('Natural transport peers only (Adani Ports, Gujarat Pipavav, Container Corp)', `${pc1(sens.natural)} → ${evALT.natural}x`, evAt(evALT.natural)),
  sr('Power names only', `${pc1(sens.power)} → ${evALT.power}x`, evAt(evALT.power)),
  sr('Set with GMR Airports added back (excluded as distorted)', `${pc1(sens.withGmr)} → ${evALT.withGmr}x`, evAt(evALT.withGmr)),
  sr('PVR INOX\'s leisure and consumer set (19 names; flagged)', `${pc1(sens.leisure)} → ${evALT.leisure}x`, evAt(evALT.leisure)),
  sr('Hotels only (flagged)', `${pc1(sens.hotels)} → ${evALT.hotels}x`, evAt(evALT.hotels)),
  sr('Peers against their five-year medians (not the same window)', `${pc1(sens.five)} → ${evALT.five}x`, evAt(evALT.five)),
  sr('Own window from Apr-2024 (after the first profit year), same-window peer move', `Own median ${n1(HEV24.med)}x, peers ${pc1(sens.w24)} → ${evALT.w24}x`, evAt(evALT.w24)),
  sr('Own window from Apr-2021 (incl. the Covid recovery), same-window peer move', `Own median ${n1(HEV21.med)}x, peers ${pc1(sens.w21)} → ${evALT.w21}x`, evAt(evALT.w21)),
  sr('No sector move', `${n2(HEV.med)}x → ${evALT.noMove}x`, evAt(evALT.noMove)),
  sr('Street multiple on our numbers: Anand Rathi 9.5x EBITDA', '9.5x our Sep-28E EBITDA before forex', evAt(9.5)),
  sr('The multiple the market pays today', `${n1(evSepNow)}x Sep-28E EBITDA before forex held for a year`, evAt(evSepNow)),
];
const tally = r => sensRows.slice(1, 10).filter(x => x[4] === r).length;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EBITDA before forex gives {{dcf.tp|inr}}; the market pays ${n1(evSepNow)}x`,
  blocks: [
    { h: 'How the street values IndiGo' },
    { p: `Three of the five brokers that disclose a method use EV multiples on FY28E with lease liabilities in net debt: Anand Rathi EV/EBITDA (9.5x), Motilal Oswal and PL Capital EV/EBITDAR (10x and 9x); JM Financial and Emkay use 20x P/E. So our primary method is EV/EBITDA, on Sep-28E (half FY28E, half FY29E) for a 12-month target, with leases as debt. We use EBITDA after aircraft rentals (not EBITDAR, because rentals are a cash cost of the fleet that is not in lease liabilities) and before the forex line: the brokers forecast no forex loss, and the rupee's effect on the dollar lease liabilities is already in net debt. P/E is not usable as our method: the stock had losses in FY20-23 and FY26, and the house forward-P/E function gives a median of ${n1(FM.median)}x with FY27 a trough year.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest dated note per broker, standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on, atOurs(s) ? `${n0(atOurs(s))} (${atLab(s)})` : '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA before forex**', `**${evMULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'The best franchise in Indian aviation, valued near the multiple its own history and its sector give'] },
    ], source: 'Broker PDFs and summaries as listed in deep.json. EBITDAR multiples are not applied to our numbers: we do not forecast EBITDAR, and the brokers\' EV definitions differ.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window (turnaround rule)', `FY21-22 were Covid years with EBITDA near zero (₹14 cr and ₹575 cr). FY23 was the first full year of flying (EBITDA before forex ₹${n0(f23.exFxEbitda)} cr), so the window starts on 1-Apr-2023: ${weeks} weekly closes to ${ASOF_TXT}. Apr-2024 and Apr-2021 starts are sensitivity rows`, 'Window from 1-Apr-2023'],
      ['2. Own forward EV/EBITDA (used)', `EV = price × shares + net debt incl. lease liabilities and net of all cash and investments (latest March balance sheet public at each date) ÷ the next full year's EBITDA before forex (company to FY26; FY27E-28E ours). Median ${n2(HEV.med)}x, 25th-75th percentile ${n1(HEV.p25)}-${n1(HEV.p75)}x; by forward year FY25 ${n1(HEVfy(2025).med)}x, FY26 ${n1(HEVfy(2026).med)}x, FY27 ${n1(HEVfy(2027).med)}x, FY28 ${n1(HEVfy(2028).med)}x`, `${n2(HEV.med)}x`],
      ['3. Trough check', `Forward years in the window are FY24-28: ${troughYears.length ? troughYears.join(', ') : 'none'} below half the previous three-year high. FY27E (₹${n0(exFx[0])} cr) is below FY26 but not a trough by the rule`, 'No adjustment'],
      ['4. Sector move (same window)', `No listed airline has a usable history (SpiceJet: losses and negative net worth), so the thin-peer rule applies. IndiGo is classified as Transport Services and sits in the Nifty Transportation & Logistics index, so we use the settled infrastructure-asset set (ADANIPORTS report), in full: ${BASE.length} names. ${grp(NAT, 'Transport')}. ${grp(POW, 'Power')}. Median ${pc1(sectorEv)}`, `× ${kEv.toFixed(3)}`],
      ['5. Growth vs the street', `Our FY28E EBITDA is below the June consensus (see Forecasts), mostly because of fuel`, 'No adjustment (§7c)'],
      ['6. Returns vs cost of capital', 'ROCE (Screener) 24% in FY24, 17% in FY25, 5% in FY26; our discount rate is {{dcf.ke|n1}}%', 'No adjustment (§7c)'],
      ['7. Result (nearest half-turn)', `${n2(HEV.med)}x × ${kEv.toFixed(3)} = ${n2(exact)}x`, `**${evMULT.base}x Sep-28E EBITDA before forex of ₹${n0(fxSep28)} cr**`],
      ['8. Bull / bear', `75th / 25th percentile with the move (${n1(HEV.p75)}x / ${n1(HEV.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
      ['9. Reported basis (cross-check)', `Same EV ÷ reported EBITDA (forex in): median ${n1(HREP.med)}x (${n1(HREP.p25)}-${n1(HREP.p75)}x) × ${kEv.toFixed(3)}; now ${n1(evNow.rep)}x FY28E`, `${repMULT.base}x (bull ${repMULT.bull}x, bear ${repMULT.bear}x)`],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; company presentations (forex line); GAM estimates FY27-28E; peers' Screener EV/EBITDA series` } },
    { exhibit: { type: 'table', title: 'Target build (base case, ₹ crore)', head: ['Part', 'Metric', 'Multiple', 'Value (₹ cr)', '₹ per share'], wide: [0], rows: [
      ...SP.map(p => [p.name, p.metric != null ? n0(p.metric) : '–', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.value / shares)]),
      { hl: true, cells: [`**Equity value / target (₹${n2(rawTp)} before rounding to ₹5)**`, '', '', `**${n0(V.sotp.equity)}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n2(shares)} cr shares. Unrounded upside ${pc1(rawUp)}. At the unrounded ${n2(exact)}x the value is ₹${n0(exactTp)} (${pc1(up(exactTp))}), also a ${ratingFor(up(exactTp))}. BUY would need ${n1(buyMult)}x; SELL would follow below ${n1(sellMult)}x.` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA before forex: median ${n1(HEV.med)}x since Apr-2023; ${n1(evNow.fx)}x now`, unit: 'EV incl. leases ÷ next full-year EBITDA before forex (x)', x: FC.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: FC.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; company presentations; GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA before forex (target)', 'EV/EBITDA, reported basis', 'DCF', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA before forex**', '**Target**', `Sep-28E EBITDA before forex ₹${n0(fxSep28)} cr; net debt incl. leases ₹${n0(ndSep28)} cr`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['EV/EBITDA, reported basis', 'Cross-check', `Sep-28E reported EBITDA ₹${n0(repSep28)} cr; same net debt`, `${repMULT.base}x (bull ${repMULT.bull}x, bear ${repMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E (new leases as capex), discount rate {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**How to read this.** The rule gives ${evMULT.base}x and ₹${n0(rawTp)}, ${n1(rawUp)}% above the price: a HOLD, and not a close one at either end (BUY needs ${n1(buyMult)}x, SELL follows below ${n1(sellMult)}x). The two cross-checks disagree and we discount both. The reported-basis multiple (${repMULT.base}x) is high because FY26's reported EBITDA was cut by ₹${n0(X.C.fy26.forexInExpenses)} cr of forex, so it overstates value when applied to a normal year. The DCF (₹${n0(mv('dcf').value)}) is low because the model treats every new aircraft as capex, never retires one, and holds working capital as a fixed share of revenue; it says that on our forecasts the cash after fleet growth is thin, which is fair for an airline. Of the nine alternative peer sets and windows, ${tally('BUY')} give a BUY, ${tally('HOLD')} a HOLD and ${tally('SELL')} a SELL: the leisure and hotel sets, which de-rated ~30%, are the ones that give a SELL.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)', 'vs CMP', 'Rating it would imply'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, sub-sets of the peer set, other windows and street multiples are sensitivity rows, not the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2 points and margin before forex +1.5 points a year; multiple ${evMULT.bull}x (75th percentile, with the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA before forex ₹${exFx.map(n0).join(' / ')} cr; ${evMULT.base}x Sep-28E EBITDA before forex of ₹${n0(fxSep28)} cr.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3 points and margin −3 points a year; multiple ${evMULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research. Net debt is about a tenth of enterprise value, so the range in value per share is wider than the range in multiples.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net debt incl. lease liabilities at Mar-27 (negative = debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months)**', '**₹{{dcf.blend.methods.2.value|n1}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. One discount rate: beta 0.95 sets it at 12.2% (cost of equity ~13.1% with net debt incl. leases at ~12% of EV). Reported EBITDA margin (after the assumed forex loss) fades to 21%; capex incl. new leases to 15% of revenue.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'r / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'The peer sets: EV/EBITDA now against the median since April 2023', head: ['Company', 'Group', 'Market value (₹ cr)', 'EV/EBITDA (x)', 'Median since Apr-2023 (x)', 'vs median', 'ROE'], rows: ALL.map(s => P[s]).filter(Boolean).map(p => [shortName(p.symbol) + (EXTRA.includes(p.symbol) ? ' (excluded)' : ''), groupOf(p.symbol), n0(p.mcapCr), p.evEbitda != null ? n1(p.evEbitda) : '–', MEDW[p.symbol] ? n1(MEDW[p.symbol]) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing EV/EBITDA (leases in EV) at the NSE close on ${ASOF_TXT}; medians 1-Apr-2023 to ${ASOF_TXT}. Base = transport and power names. Excluded: ${Object.values(D.peers.excluded).map(rup).join(' ')}` } },
  ],
};

module.exports = { street, valuation };
