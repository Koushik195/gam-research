// AFCONS report, part 5: street view and valuation (own forward P/E since listing x same-window sector move, the flag, sensitivities, DCF, peers).
const X = require('./AFCONS.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNR, OWNL, OWN6, OWN12, OWN26, OWNX, byFY, fwdNow, sepNow, trailPe, P, drW, dr5, medW, CONS, CG, sectorW, sectorEv, subsets, kW, k26, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, evNow, DCFALT, mv, rating, ratingAt, ST, medTp, nBuy, nHold, nSell, sd, epsCagr, PEERS, stMult, tpAt, epsEx, epsRep, troughLine, ARI } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(drW[s])}`;
const ariSep = (ARI.eps.FY28E + ARI.eps.FY29E) / 2, ariTp = Math.round(25 * ariSep / 5) * 5;
if ([altTp.reported, altTp.listing, altTp.w6, altTp.r12, altTp.no27, altTp.w26, altTp.cg, altTp.noNcc, altTp.five, altTp.noMove, tpAt(25)].some(t => ratingAt(t) !== 'BUY')) throw new Error('AFCONS part5: a sensitivity row is no longer BUY; rewrite the flag text');
const dcfV = Math.round(mv('dcf').value / 5) * 5;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nHold} Hold, ${nSell} Sell; median target ₹${n0(medTp)}`,
  blocks: [
    { p: D.street.summary.replace(/Rs/g, '₹') },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(c => [c.replace(/Rs/g, '₹')]), source: `Broker notes and company filings to ${ASOF_TXT}` } },
    { callout: `**Where we differ.** Our Sep-28E EPS (₹${n1(epsSep.base)}) is close to what Elara's May target implies and above Arihant's. The whole of the gap between our target and the street's is the multiple: the two brokers that use P/E apply 25x; the house rule gives ${peMult}x. We explain below why the rule gives that number here, and why we think it should be read with unusual care.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since 1-Feb-2025 (every weekly close; FY26 EPS before the labour-code item) × construction set\'s move over the same window**', `${n1(OWN.med)}x × ${kW.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('Same, on reported FY26 EPS', `${n1(OWNR.med)}x × ${kW.toFixed(3)}`, ALT.reported, altTp.reported),
  row('Since listing (IPO months not skipped)', `${n1(OWNL.med)}x × ${kW.toFixed(3)}`, ALT.listing, altTp.listing),
  row('Six IPO months skipped (from 1-May-2025) × same-window move', `${n1(OWN6.med)}x × ${kx(subsets.w6)}`, ALT.w6, altTp.w6),
  row('**Last 12 months (the HYUNDAI form for a recent listing) × same-window move**', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row(`**FY27E treated as a trough year (it is ${Math.round(epsRep[2027] / epsRep[2025] * 100)}% of the FY25 peak; the line is 50%)**`, `${n1(OWNX.med)}x × ${kW.toFixed(3)}`, ALT.no27, altTp.no27),
  row('**After the earnings break only: since 1-Apr-2026 × same-window move (our bear multiple)**', `${n1(OWN26.med)}x × ${k26.toFixed(3)}`, ALT.w26, altTp.w26),
  row('Sector move from the capital-goods set (BHEL / KEC set)', `${n1(OWN.med)}x × ${kx(subsets.cg)}`, ALT.cg, altTp.cg),
  row('Construction set without NCC (the set as NCC\'s own report uses it)', `${n1(OWN.med)}x × ${kx(subsets.noNcc)}`, ALT.noNcc, altTp.noNcc),
  row('Construction set\'s five-year move instead of the same window', `${n1(OWN.med)}x × ${kx(subsets.five)}`, ALT.five, altTp.five),
  row('No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row('**Street: 25x (Elara, Nuvama) on our Sep-28E EPS**', 'Two brokers', 25, tpAt(25)),
  ['Street: 25x on Arihant\'s Sep-28E EPS (₹' + n1(ariSep) + ')', 'Arihant EPS, 11-Aug-2026', '25x', n0(ariTp), up(ariTp), ratingAt(ariTp)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x and brokers use 25x`,
  blocks: [
    ...streetBlocks('AFCONS', {
      rating,
      streetIntro: `Of the brokers that disclose a method, two value Afcons on **P/E** (25x FY28E earnings) and one on EV/EBITDA (7x FY29E). We use P/E on Sep-28E earnings (half FY28E, half FY29E), with EV/EBITDA and a DCF as cross-checks. Only Arihant and Nomura are dated after the Q1FY27 results.`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)})${s.latest === false ? ' — before Q4FY26, not in the median' : ''}`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', (s.thesis || '').replace(/Rs/g, '₹')]),
      ourThesis: 'A record order book bought at a price that assumes little; the rule\'s multiple overstates what the market will pay until earnings and cash recover',
      streetSource: D.street.src,
      derivationIntro: `We derive the multiple from the stock's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). Afcons listed on 4-Nov-2024, so its history is short: we use every weekly close from 1-Feb-2025 (the IPO months skipped) and measure the peers over the same window. Trough rule, year by year: the line is half the highest EPS of the previous three years, ₹${n2x(troughLine(2027))}. FY26 EPS was ₹${epsRep[2026].toFixed(2)} (₹${epsEx[2026].toFixed(2)} before the labour-code charge) and our FY27E is ₹${n2x(epsRep[2027])}: both just above the line, so no year is left out.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E on every weekly close since 1-Feb-2025: median ${n1(OWN.med)}x (range ${n1(OWN.min)}-${n1(OWN.max)}x; ${OWN.n} closes). By forward year: FY26 ${n1(byFY(2026).med)}x (Feb-Mar 2025), FY27E ${n1(byFY(2027).med)}x (Apr-2025 to Mar-2026), FY28E ${n1(byFY(2028).med)}x (since Apr-2026). House function on five-weekly samples: ${n1(FM.median)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Construction set: trailing P/E on ${ASOF_TXT} vs each name's median since 1-Feb-2025: ${CONS.map(rr).join(', ')}; median ${pc1(sectorW)}`, `${n1(OWN.med)}x × ${kW.toFixed(3)} = ${n1(OWN.med * kW)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers, from a depressed FY26; FY29E EPS only ${pc((F.eps[2] / A.eps[b - 1] - 1) * 100)} against FY25`, 'A recovery, not growth: no case for a premium multiple'],
        ['4. Peers (check)', `Trailing P/E: ${CONS.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: far above every peer, L&T included`],
        ['5. Returns (check)', `ROE ${X.FY26.ratios.roe}% in FY26 vs our ${n1(V.ke)}% discount rate; {{F.roe.2|pct}} in FY29E`, 'Returns below the cost of capital argue against any premium: a strong caution on the rule\'s result'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); construction peer set per NCC.ctx.js; GAM Research`,
      history: { field: 'eps', from: '2025-02-01', median: OWN.med, label: `Median since Feb-2025: ${n1(OWN.med)}x`, title: `One-year-forward P/E, five-weekly samples: 50-65x until March 2026, ${n1(OWN26.med)}x median since April 2026 (last sample is before 30-Sep; ${n1(fwdNow)}x at the 30-Sep close)`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E operating profit less net debt) gives ₹${n0(mv('ev').value)}: ${evMult}x is Afcons's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since 1-Feb-2025 times the construction set's ${pc1(sectorEv)} move; the stock is at ${n1(evNow)}x FY28E. The DCF is far lower, ₹${n0(dcfV)}: the engine holds working capital at ${Math.round(F.owcPct)}% of revenue (the Mar-2026 level, 143 days) on every new rupee of sales, and capex stays near 4% of revenue, so growth consumes the cash. With working capital on new revenue at 120 days (management's target) our replica gives ₹${n0(DCFALT.d120)}, and at 63 days (the Mar-2024 level) ₹${n0(DCFALT.d63)}; charging bank guarantee commission to operating costs, as it should be, takes about ₹${n0(DCFALT.d63 - DCFALT.d63Bg)} off each. None reaches today's price. The DCF says what the P/E cannot: at the present working-capital intensity Afcons's growth does not produce cash for shareholders.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per NCC.ctx.js and BHEL.ctx.js. All rows but the last on our Sep-28E EPS of ₹' + n1(epsSep.base) } },
    { callout: `**Read the target with this flag in mind.** The rule measures what the market paid for the earnings that actually arrived a year later. For Afcons those earnings halved after listing. Through 2025 the stock traded at ₹400-470 on much higher expected earnings: ICICI Securities had a Buy and a ₹496 target in August 2025, and even in May 2026, after a 24% cut, Nuvama's FY27E EPS was still about ₹11 (its note put the stock at 27.6x FY27E), so about ₹15 before the cut (our arithmetic). Investors paying ₹420-450 thought they were paying under 30x. FY26 came in at ₹${epsRep[2026].toFixed(2)} and we forecast ₹${n1(F.eps[0])} for FY27E, which turns the same prices into ${n1(byFY(2027).med)}x. That is a record of disappointment, not of what investors will pay for earnings they believe. The trough rule would normally remove such years, but FY26 and our FY27E sit 3% and ${Math.round((epsRep[2027] / troughLine(2027) - 1) * 100)}% above its line. So the base multiple of ${peMult}x is the rule applied as written, and we do not adjust it by judgement. The rows that use only evidence from after the earnings break are tightly grouped: ₹${n0(altTp.w26)} (since April 2026), ₹${n0(altTp.no27)} (FY27E as a trough), ₹${n0(tpAt(25))} (the street's 25x), ₹${n0(altTp.r12)} (last 12 months). **Every row on our EPS is a BUY, so the rating does not depend on the flag; the size of the upside does.** A reader who trusts only the post-break evidence should take ₹${n0(tpAt(25))}-${n0(altTp.r12)} as the target range. On Arihant's lower EPS at 25x the value is ₹${n0(ariTp)}, about today's price: the rating does depend on earnings recovering as we forecast.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); operating margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (the post-April-2026 median × the sector move over that window) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt incl. leases at Mar-27 (shown as negative net cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**DCF value rolled six months to the target date (₹35 as used in the cross-check; the engine rounds it to the nearest ₹10)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}% (a blended cost of capital), terminal growth ${AS.dcf.terminalGrowth}%` } },
    { exhibit: { type: 'table', title: 'DCF value by working capital on new revenue (₹ per share; own-file replica of the engine)', head: ['Working capital on new revenue', 'Statutory margin', 'Margin after bank guarantee commission'], rows: [
      [`${Math.round(F.owcPct)}% of revenue (143 days, Mar-2026; the engine)`, n0(DCFALT.engine), n0(DCFALT.engineBg)], ['33% (120 days, management\'s target)', n0(DCFALT.d120), n0(DCFALT.d120Bg)], ['17% (63 days, Mar-2024)', n0(DCFALT.d63), n0(DCFALT.d63Bg)],
    ], source: 'GAM Research (AFCONS.ctx2.js)' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹, to the nearest ₹10): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Construction and capital-goods peers at the ${ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'Operating margin', 'P/E (x)', 'Median since Feb-25', 'vs that median', '5-yr move', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'AFCONS' ? '**Afcons**' : shortName(p.symbol) + (CONS.includes(p.symbol) ? '' : ' (capital goods)'), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), medW[p.symbol] ? n1(medW[p.symbol]) : '–', drW[p.symbol] == null ? '–' : pc1(drW[p.symbol]), dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; latest financial year. Afcons's trailing P/E on Screener (${n1(P.AFCONS.pe)}x) leaves out exceptional items; on the last four quarters' reported EPS (₹${X.trailEps.toFixed(2)}) it is ${n1(trailPe)}x. Afcons is not part of the sector move.` } },
  ],
};
function n2x(v) { return (Math.round(v * 100) / 100).toFixed(2); }
module.exports = { street, valuation };
