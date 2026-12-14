// RHI Magnesita India report, part 5: street view and valuation (derivation, sensitivities, DCF, peers).
const X = require('./RHIM.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNR, OWNW, OWNP, OWNA, byFY, fwdNow, P, dr5, med5, SET, STEEL, sector5, sectorP, sectorEv, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, medTp, epsCagr, epsCoreB, PEERS } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100), dcfv = Math.round(mv('dcf').value / 5) * 5;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two current Buys, median target ₹${n0(medTp)}, with multiples being cut`,
  blocks: [
    { p: `Few brokers cover RHIM. We found two with a target and method standing on ${ASOF_TXT}. **Monarch Networth** (Buy, ₹522) averages 28x P/E and 15x EV/EBITDA on June 2028 estimates. **Nuvama** (Buy, ₹557) uses 32x FY28E EPS. Both cut earnings after the March quarter, and Monarch also cut its multiples from 30x and 17x, "to account for the lower profitability (margins) outlook due to overcapacity in the industry". ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rup(r)]), source: 'Company filings and calls, broker notes to 30-Sep-2026; GAM Research' } },
  ],
};

const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const row = (t, how, key) => [t, how, `${ALT[key]}x`, n0(altTp[key]), up(altTp[key])];
const x3 = v => v.toFixed(3);
const sensRows = [
  ['**Base (house rule): median since Apr-2021 × five-year peer move**', `${n1(OWN.med)}x × ${x3(k)}`, `**${peMult}x**`, `**${n0(V.tp)}**`, `**${up(V.tp)}**`],
  row('**After the de-rating: median since 1-Apr-2025 × peers\' move over the same window (flagged)**', `${n1(OWNP.med)}x × ${x3(1 + sectorP / 100)}`, 'postBreak'),
  row('Reported EPS (loss years FY23, FY24 and FY26 drop out)', `${n1(OWNR.med)}x × ${x3(k)}`, 'reported'),
  row('Nuvama\'s multiple on our EPS', '32x', 'nuvama'),
  row('Monarch Networth\'s P/E on our EPS', '28x', 'mncl'),
  row('Every weekly close instead of every fifth', `${n1(OWNW.med)}x × ${x3(k)}`, 'allWeekly'),
  row('FY23 EPS also before ~₹64 cr of deal costs', `${n1(OWNA.med)}x × ${x3(k)}`, 'acqCosts'),
  row('Peer move: Vesuvius India alone', `${n1(OWN.med)}x × ${x3(1 + subsets.vesuvius / 100)}`, 'vesuvius'),
  row('Peer move: capital-goods names alone', `${n1(OWN.med)}x × ${x3(1 + subsets.capgoods / 100)}`, 'capgoods'),
  row(`Peer move: steel makers (${STEEL.map(shortName).join(', ')})`, `${n1(OWN.med)}x × ${x3(1 + subsets.steel / 100)}`, 'steel'),
  row('Peer move: Vesuvius India and IFGL (IFGL distorted)', `${n1(OWN.med)}x × ${x3(1 + subsets.refr / 100)}`, 'refr'),
  row('No sector move', `${n1(OWN.med)}x`, 'noMove'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: {{dcf.tp|inr}} on the house rule; ₹${n0(altTp.mncl)}-${n0(altTp.postBreak)} on today's multiples. BUY on either`,
  blocks: [
    { callout: `**Read this first.** Our rule takes the median multiple of the last five and a half years. For RHIM that includes ${n1(byFY(2024).med)}x, ${n1(byFY(2025).med)}x and ${n1(byFY(2026).med)}x for prices set against FY24, FY25 and FY26 earnings, years when profit came in far below hopes. Since April 2025 the stock has traded at about ${Math.round(OWNP.med)}x. If that lower level is the new normal, the fair target is nearer **₹${n0(altTp.postBreak)} (${up(altTp.postBreak)})** than **{{dcf.tp|inr}}**. We publish on the rule, as for every company, and flag the gap. The rating does not depend on it.` },
    ...streetBlocks('RHIM', {
      rating,
      streetIntro: 'Both current brokers use **P/E**; one averages it with EV/EBITDA. So P/E is our primary method, on Sep-28E EPS (half FY28E, half FY29E). EV/EBITDA and DCF are cross-checks. Where a broker uses a single P/E, the "At our EPS" column applies it to our EPS for the same year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'Margins partly repaired after a costly deal; own median multiple adjusted for the sector. Our EPS is below Monarch\'s, our multiple well above both brokers\'',
      streetSource: 'Monarch Networth notes (31-May-2026, 13-Aug-2026, PDFs); Nuvama as reported by Business Today (1-Jun-2026); Trendlyne report list; n.d. = method not disclosed',
      derivationIntro: 'Start from the stock\'s own one-year-forward P/E since April 2021, on EPS before exceptional items. Adjust it for how far peers\' P/E sits from their own five-year medians at 30-Sep-2026. Nothing else is added (house rule §7c); the rest are checks.',
      derivation: [
        ['1. Its own history', `Forward P/E since 1-Apr-2021, EPS before impairments: median ${n1(OWN.med)}x; middle half ${n1(OWN.p25)}-${n1(OWN.p75)}x; by forward year ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}. No year qualifies as a trough on this basis`, `Starting point: ${n1(OWN.med)}x`],
        ['2. One-offs', `FY23, FY24 and FY26 carry goodwill charges of ₹661 cr, ₹326 cr and ₹556 cr. On reported EPS those years are losses and drop out; the median of what is left is ${n1(OWNR.med)}x`, 'EPS before one-offs used; reported shown as a sensitivity'],
        ['3. Sector move', `Three refractory makers are listed. IFGL's profit has more than halved, which distorts its P/E, so one name (Vesuvius India) is left. Widened to the capital-goods set of our BHEL report. Against own five-year median: ${SET.map(rr).join(', ')}; middle value ${pc1(sector5)}. RHIM itself ${pc1(dr5.RHIM)} (not used)`, `${n1(OWN.med)}x × ${x3(k)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS before exceptional items from ₹${n1(epsCoreB)} (FY26) to ₹${n1(F.eps[2])} (FY29E), ~${Math.round(epsCagr)}% a year from a low base`, 'Supports an above-market multiple only while the recovery lasts'],
        ['5. Peers (check)', `Vesuvius India, with better margins and returns, trades at ${n1(P.VESUVIUS.pe)}x trailing; Monarch Networth values it at 35x forward (27-Feb-2026)`, `${peMult}x is above the better company: a reason for caution`],
        ['6. Returns (check)', `ROE {{F.roe.0|pct}} in FY27E and {{F.roe.2|pct}} in FY29E against a ${n1(V.ke)}% cost of equity`, 'Does not support a premium multiple'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); annual reports FY22-26; peer set of our BHEL report; GAM Research`,
      crossNote: `**What the cross-checks say.** EV/EBITDA at ${evMult}x (the stock's ${n1(EVS.med)}x forward median × the peers' ${pc1(sectorEv)} move) gives ₹${n0(mv('ev').value)}. The DCF gives ₹${n0(dcfv)}, below today's price: with a ${n1(V.ke)}% cost of equity, working capital at 36% of sales and margins ending at 14.5%, the cash flows do not cover what the market already pays. So three of the checks (peers, returns, DCF) argue for less than the rule gives. That is why we stress the ₹${n0(altTp.mncl)}-${n0(altTp.postBreak)} range.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs price'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peer sets of our BHEL and JSW Steel reports plus Vesuvius India' } },
    { p: `**Why capital goods and not steel as the wider set?** RHIM is classified under industrial products (Screener.in), brokers value it on P/E like one, and steel makers' P/Es swing with the steel price while RHIM's sales follow tonnes melted. The choice barely matters: every peer set except the one with IFGL gives a target between ₹${n0(altTp.steel)} and ₹${n0(altTp.capgoods)}. What matters is how much of 2022-25 you count.` },
    { callout: `**Rating flag.** Every row above gives BUY (+15% or more). The lowest, Monarch Networth's 28x on our EPS, gives ₹${n0(altTp.mncl)} (${up(altTp.mncl)}). But the cushion also depends on our profit forecast: at 28x, the BUY would be lost if Sep-28E EPS came in below about ₹${n1(price * 1.15 / 28)}, ${Math.round((1 - price * 1.15 / 28 / epsSep.base) * 100)}% under our number, which is a little under one point of EBITDA margin.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, peers' discount closed) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Volume +3.5% then +7-7.5% a year; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (own 25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}. At Monarch Networth's 28x it would be ₹${n0(Math.round(epsSep.bear * 28 / 5) * 5)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research; rounded to the nearest ₹10 here and in the grid below, to the nearest ₹5 elsewhere' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'RHIM' ? '**RHI Magnesita India**' : shortName(p.symbol) + (SET.includes(p.symbol) ? '' : ' (sensitivity)'), n0(p.mcapCr), n0(p.revenue), `${p.ebitdaMargin}%`, n1(p.pe), n1(med5[p.symbol]), pc1(dr5[p.symbol]), n1(p.evEbitda), `${p.roe}%`]), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; last full year (Vesuvius India: calendar 2025). RHIM's 42.4x is on Screener's adjusted EPS of about ₹9.1 for the last four quarters; its ROE is after the FY26 impairment. Not used: ${D.peers.excluded.map(([s, w]) => `${s === 'CARBORUNIV' ? 'Carborundum Universal' : 'IFGL Refractories'} (${rup(w)})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
