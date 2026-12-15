// Adani Energy Solutions report, part 5: the street and the valuation (SOTP on EV/EBITDA, Sep-28E; P/E and DCF
// cross-checks; sensitivities; scenarios; peers). Own forward EV/EBITDA since Apr-2021 × the ten Power peers' five-year
// EV/EBITDA move (PLAYBOOK §4, §7c); ESP on PTC India's median × the same move.
const X = require('./ADANIENSOL.ctx');
const { D, F, n0, n1, n2, pc2, price, OWN, OWNPOST, OWN12, OWNPRE, OWNTOT, evByFy, sectorMv, k, EVMV, EVMVPOST, PEMV, PEERS, SET, SENSMV, shortName, MULT, EMULT, PTC, PEMULT, PEOWN, PEREP, PEPOST, kPe,
  SP, coreSep, espSep, ndSep, SENS, EXTRA, rating, buyBelow, sellAbove, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, NCI, QIP, shares, evRows, sep, bm, impliedPe, impliedEv } = X;
const { ruleText } = require('../../src/ratings');
const { peersAsOf } = require('./asof-peers');
const dt = s => s.split('-').reverse().join('-');
const SELF = peersAsOf(['ADANIENSOL'], '2026-09-30')[0];
const r0 = v => n0(Math.round(v));
const fy = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27', 'FY28'];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: five targets, ₹1,500-2,060, median ₹${n0(medTp)}; every disclosed method is a sum of the parts on EV/EBITDA`,
  blocks: [
    { p: `Five targets stood on ${ASOF_TXT} (latest note per broker found): ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${dt(s.date)})`).join(', ')}. A post-Q1 consensus was ₹1,748 (Webull). ${D.street.majority} So the sum of the parts on EV/EBITDA is our primary method. The common thesis: a contracted transmission order book that roughly doubles tariff revenue by FY30, Mumbai's regulated growth, smart meters as a second annuity, and (for Jefferies) the ESP as a growing, increasingly contracted business. The April targets (₹1,500-1,513) followed a 51% one-month rally; the summer notes (₹1,752-2,060) came after Q1's ESP-driven beat.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { callout: `**Where we part company:** on method we agree. On the multiple, Jefferies' and PL's 22x for transmission is above anything the stock has earned since early 2023 (post-break median ${n1(OWNPOST.med)}x) and above Power Grid at ~${n1(EVMV.POWERGRID.cur)}x trailing. On earnings, we keep the ESP near ₹1,300-1,550 cr rather than building on Q1, and smart meters on the Ind AS basis.` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E core EBITDA and ${EMULT.base}x for trading give {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA (after the QIP cash)`,
  blocks: [
    { h: 'How the street values AESL' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP: EV/EBITDA**', `**${MULT.base}x core; ${EMULT.base}x ESP**`, '**Sep-28E**', 'The street\'s method at the multiple the stock and its peers have earned; trading valued as trading'] },
    ], source: 'PL Capital PDF; other brokers via Business Today and Outlook Business coverage as cited in deep.json. n.d. = not disclosed. Elara left out (standing target not confirmed from a dated source).' } },
    { h: `Our core multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple since Apr-2021, then apply the sector's five-year move. **Measure:** EV = market value + borrowings + minorities − cash − investments at the latest published balance sheet, over next year's operating EBITDA (Screener basis: before other income and exceptional items, incl. SCA margins; our FY27E/FY28E for recent dates). There is no segment history, so the group multiple is used for the grid businesses; trading earned ₹12-84 cr a year before FY27, so the history is in effect theirs. **Rules checked:** no forward year is a trough (EBITDA rose every year) and there was no turnaround. **Regime break (flagged, 1-Dec decision):** the stock traded at a median ${n1(OWNPRE.med)}x before the 24-Jan-2023 short-seller report and ${n1(OWNPOST.med)}x since Apr-2023; we publish on the rule as written and show the post-break window below.` },
    { exhibit: { type: 'table', title: 'Deriving the multiples (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since 1-Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). By forward year: ${fy.filter(f => evByFy[f]).map(f => `${f} ${n1(evByFy[f].med)}x`).join(', ')}`, `${n1(OWN.med)}x`],
      ['2. Sector move (five-year)', `Ten Power peers, EV/EBITDA at the ${ASOF_TXT} close vs five-year median: ${SET.map(s => `${shortName(s)} ${pc2(EVMV[s].mv)}`).join(', ')}. AESL itself is outside the set (P/E up to 478x)`, `Median ${pc2(sectorMv)}`],
      ['3. Core result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n2(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x (set in the 2021-22 bubble) and 25th percentile ${n1(OWN.p25)}x, × ${k.toFixed(4)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. ESP (no own history)', `PTC India (listed power trader, standalone): EV/EBITDA median since Apr-2021 ${n1(PTC.med)}x (Screener, trailing; ${PTC.n} points; ${n1(PTC.now)}x at 30-Sep) × ${k.toFixed(4)}; bull/bear from its 75th/25th percentiles ${n1(PTC.p75)}x/${n1(PTC.p25)}x`, `**${EMULT.base}x** (bull ${EMULT.bull}x, bear ${EMULT.bear}x)`],
      ['6. Street multiples', 'Jefferies 22x ex-trading, 5x trading (Sep-28E); JM 15x transmission, 13x smart metering (FY28E); PL 22x / 10x', 'Shown as sensitivity rows'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM FY27-28E; peers from their Screener files at the NSE close; tools/authoring/sector-factor.js` } },
    { exhibit: { type: 'table', title: 'Peer moves (EV/EBITDA, x)', head: ['Peer', 'Now', 'Five-year median', 'Five-year move', 'Median since Apr-2023', 'Move since Apr-2023', 'Five-year P/E move'], rows: [
      ...SET.map(s => [shortName(s), n1(EVMV[s].cur), n1(EVMV[s].md), pc2(EVMV[s].mv), n1(EVMVPOST[s].md), pc2(EVMVPOST[s].mv), PEMV[s] ? pc2(PEMV[s].mv) : '–']),
      { hl: true, cells: ['**Median of ten**', '', '', `**${pc2(sectorMv)}**`, '', `**${pc2(SENSMV.post)}**`, `**${pc2(SENSMV.pe5)}**`] },
    ], source: 'Screener.in EV/EBITDA and P/E charts (positive values), NSE close 30-Sep-2026. Moves rounded to 0.1 point per peer, as in sector-factor.js.' } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : (/net debt/i.test(p.name) ? `₹${n0(-p.metric)} cr` : '–'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded to ₹5)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n2(shares)} cr post-QIP shares. Implied: ${n1(impliedEv)}x Sep-28E group EBITDA, ${n1(impliedPe)}x Sep-28E EPS.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA (SOTP)**', '**Target**', `Core ₹${n0(coreSep)} cr + ESP ₹${n0(espSep)} cr Sep-28E EBITDA − net debt ₹${n0(ndSep)} cr + QIP − minorities`, `${MULT.base}x / ${EMULT.base}x`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(bm('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(bm('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021 (median ${n1(OWN.med)}x; ${n1(OWNPOST.med)}x since Apr-2023)`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA SOTP (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(bm('sotp').value), Math.round(bm('pe').value), Math.round(bm('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', source: 'GAM Research; street as cited' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on owners' EPS before one-offs has a median of ${n1(PEOWN.med)}x (${n1(PEPOST)}x since Apr-2023; ${n1(PEREP.med)}x on reported EPS); × the peers' five-year P/E move (${pc2(SENSMV.pe5)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(bm('pe').value)}, above the target because the window holds the 2021-22 P/E of 90-440x. The DCF (₹${n0(bm('dcf').value)}) is far below: at a 10.5% WACC, a 35-year flat tariff is worth only ~9-10x its EBITDA, and the engine's straight-line fade cannot show tariffs stepping up when the HVDC links commission. Read together: the price needs both the order book delivered and decades of new bids won at today's returns. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
  ],
};

valuation.blocks.push(...require('./ADANIENSOL.part5b'));
module.exports = { street, valuation };
