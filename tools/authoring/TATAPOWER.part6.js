// Tata Power report, part 6: the street and the valuation (SOTP on EV/EBITDA, Sep-28E, one multiple for all clusters;
// P/E and DCF cross-checks). Own forward EV/EBITDA since Apr-2021 × the nine other Power peers' five-year EV/EBITDA move
// (PLAYBOOK §4, §7c). Custom street table (as ADANIENSOL), so valuation-blend's name stripping does not arise.
const X = require('./TATAPOWER.ctx');
const { D, F, n0, n1, n2, pc2, price, OWN, OWNRR, OWN12, evByCal, sectorMv, k, EVMV, PEMV, EVMVRR, EVMV12, SET, SENSMV, shortName, MULT, PEMULT, PEOWN, PEREP,
  SP, ebSep, ndSep, rating, ST, medTp, nBuy, nHold, nSell, ASOF_TXT, fwdEvNow, NCI, shares, evRows, sep, bm, impliedPe } = X;
const dt = s => s.split('-').reverse().join('-');
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const nd = v => (v == null ? 'n.d.' : v);
const lo = Math.min(...ST.map(s => s.tp)), hi = Math.max(...ST.map(s => s.tp));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${ST.length} targets from ₹${lo} to ₹${hi}, median ₹${n0(medTp)}; ${nBuy} buys, ${nHold} holds, ${nSell} sells; every disclosed method is a sum of the parts`,
  blocks: [
    { p: `${ST.length} targets stood on ${ASOF_TXT} (latest note per broker we could date): ${ST.map(s => `${s.broker} ${s.rating} ₹${s.tp} (${dt(s.date)})`).join(', ')}. The bulls (Citi, ICICI Securities, MOSL, Elara, JM, Sharekhan) build on renewables growth, the solar factory and the end of Mundra's losses; the bears (Goldman Sachs, Kotak, Nuvama) on valuation, weak RE execution and a JV share that disappointed in Q4FY26. Every broker that discloses a method (MOSL, PL, ICICI Securities, Nuvama, JM) uses a sum of the parts: regulated businesses on 2-2.8x regulated equity or book, renewables on 12-13x FY28E EV/EBITDA, Mundra near book, pumped storage at book or on a project value.` },
    { exhibit: { type: 'table', title: 'MOSL\'s and PL\'s sums of the parts (₹ per share)', head: ['Part', 'MOSL (₹454)', 'PL (₹414)'], rows: [
      ['Regulated businesses', '110 (2.5x regulated equity of ₹13,804 cr)', '94 (2x regulated equity)'],
      ['Renewables incl. TP Solar', '240 (12x FY28E EBITDA of ₹9,776 cr)', '148 (13x FY28E EV/EBITDA)'],
      ['Mundra / coal', '5 (coal at 1x book)', '74 (Mundra at 1x loans plus equity)'],
      ['Pumped storage', '13 (1x book, ₹3,765 cr)', '40 (2.8 GW at ₹8 bn/GW, 14x)'],
      ['Others, investments, cash', '86 (others 1x book ₹17; cash and investments ₹69)', '58 (other investments)'],
    ], source: 'MOSL and PL Q1FY27 result updates, 28-Jul-2026 (read in full)' } },
    { callout: `**Where we part company:** on method we agree (a sum of the parts), but we value every cluster on one EV/EBITDA multiple and deduct the group's net debt once. The two full notes differ by ₹${240 - 148} a share on renewables and ₹${74 - 5} on Mundra alone, which shows how much the book-based parts depend on unverifiable debt splits: Mundra's debt sits inside the standalone company (₹23,966 cr of debt at Jun-2026, shared with the Mumbai regulated businesses). On earnings we are close to PL and well below MOSL for FY28E (Forecasts).` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA for every cluster gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E, on its own median`,
  blocks: [
    { h: 'How the street values Tata Power' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [5, 7], rows: [
      ...ST.map(s => [`${s.broker}${s.verified ? '' : ' *'}`, dt(s.date), s.rating, n0(s.tp), nd(s.method), nd(s.multiple), nd(s.on), s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP: EV/EBITDA**', `**${MULT.base}x every cluster**`, '**Sep-28E**', 'The street\'s method at the multiple the stock and its peers have earned; group debt deducted once'] },
    ], source: `${D.street.sources.join('; ')}. * = press report or aggregator, not verified against the note; n.d. = not disclosed. Geojit and HSBC left out (no dated standing view).` } },
    { h: `Our multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): the stock's own one-year-forward multiple since Apr-2021, times the sector's five-year move. **Measure:** EV = market value + borrowings (incl. leases) + minorities at book − cash − investments, from the latest published balance sheet, over next year's operating EBITDA (Screener basis: before other income, regulatory income and the JV share; our FY27E/FY28E for dates from Apr-2025). **Rules checked:** no trough (operating EBITDA rose every year since FY20), no turnaround (profitable throughout), and no regime break: calendar-year medians ${Object.entries(evByCal).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}; the 2024 power rally came and went. **Parts:** no cluster has its own listed history (TPREL is unlisted), so each follows the company's own median; the street's 12-13x for renewables and 2-2.5x regulated equity are sensitivity rows. Minorities are deducted at book, the way the historical EV counts them.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since 1-Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). Since Jul-2023 ${n1(OWNRR.med)}x; last 12 months ${n1(OWN12.med)}x`, `${n1(OWN.med)}x`],
      ['2. Sector move (five-year)', `Nine other Power peers, EV/EBITDA at the ${ASOF_TXT} close vs their five-year median (table below); Tata Power excluded`, `Median ${pc2(sectorMv)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n2(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th percentile ${n1(OWN.p25)}x, × ${k.toFixed(4)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Where the stock is', `${n1(fwdEvNow)}x FY28E EBITDA at ₹${n0(price)} (our forecasts)`, 'Close to the median'],
      ['6. Street multiples', 'MOSL 12x and PL 13x FY28E EBITDA for renewables; 2-2.5x regulated equity; JM 12.6x (unverified)', 'Sensitivity rows'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM FY27-28E; peers from their Screener files at the NSE close (tools/authoring/sector-factor.js --exclude TATAPOWER)` } },
    { exhibit: { type: 'table', title: 'Peer moves (x)', head: ['Peer', 'EV/EBITDA now', 'Five-year median', 'Five-year move', 'Move since Jul-2023', '12-month move', 'Five-year P/E move'], rows: [
      ...SET.map(s => [shortName(s), n1(EVMV[s].cur), n1(EVMV[s].md), pc2(EVMV[s].mv), pc2(EVMVRR[s].mv), pc2(EVMV12[s].mv), PEMV[s] ? pc2(PEMV[s].mv) : '–']),
      { hl: true, cells: ['**Median of nine**', '', '', `**${pc2(sectorMv)}**`, `**${pc2(SENSMV.rr)}**`, `**${pc2(SENSMV.l12)}**`, `**${pc2(SENSMV.pe5)}**`] },
    ], source: 'Screener.in EV/EBITDA and P/E charts (positive values), NSE close 30-Sep-2026; moves rounded to 0.1 point per peer, as in sector-factor.js. Reproduces the brief\'s factors (EV/EBITDA 0.00%, P/E −5.40%).' } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `${p.metric < 0 ? '−' : ''}₹${n0(Math.abs(p.metric))} cr Sep-28E EBITDA` : (p.metric ? `₹${n0(-p.metric)} cr` : 'Book'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded to ₹5)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n2(shares)} cr shares. Cluster EBITDA on the company basis; the "less" line takes out the other and regulatory income it includes, so the total equals Sep-28E Screener-basis EBITDA of ₹${n0(ebSep)} cr. Minorities at Mar-26 book ₹${n0(NCI)} cr. Implied P/E on Sep-28E EPS: ${n1(impliedPe)}x.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA (SOTP)**', '**Target**', `₹${n0(ebSep)} cr Sep-28E EBITDA − net debt ₹${n0(-ndSep)} cr + PSP at book − minorities`, `${MULT.base}x`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', sg(bm('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', sg(bm('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA SOTP (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(bm('sotp').value), Math.round(bm('pe').value), Math.round(bm('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', source: 'GAM Research; street as cited' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on owners' EPS before one-offs has a median of ${n1(PEOWN.med)}x (${n1(PEREP.med)}x on reported EPS); × the peers' P/E move (${pc2(SENSMV.pe5)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(bm('pe').value)}, ${Math.abs(Math.round(bm('pe').vsTarget))}% below the target, because our EPS grows more slowly than EBITDA (depreciation and interest on the capex). The DCF (₹${n0(bm('dcf').value)}) is close to zero: at a 10% cost of capital, ~₹24,000 cr a year of capex that earns a 10-12% EBITDA yield adds little value, free cash flow to the firm stays negative until FY34E, and the whole value sits in the terminal year. The market, like the street, prices Tata Power on the assumption that new projects earn more than their cost of capital; the DCF says that is not yet proven.` },
  ],
};

valuation.blocks.push(...require('./TATAPOWER.part6b'));
module.exports = { street, valuation };
