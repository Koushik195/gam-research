// Leela Palaces report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./THELEELA.ctx');
const { C, F, V, AS, n0, n1, pc, ASOF_TXT, price, sh, mv, hm, pem, ebitdaSep28, HPE, FM, peNow, PEERS, drEv, drPe, CORE, sectorDrPe, sectorDrEv, peAfter, shortName, rating, VAR2, VAR3,
  buyBelow, sellAbove, ruleText, Q1, FY26, SEG, impliedWacc, HEV, evNow, perTurn, tpOf, jvSep28, ndSep28, impliedMult, WIN, shortDate, D, multForBuy } = X;
const so = mv('sotp'), pe = mv('pe'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const jvZero = VAR3.find(v => /worth nothing/.test(v.name)), far = VAR3.find(v => /floor-area/.test(v.name));

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**EV/EBITDA, ventures at cost**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr`, `${hm.base}x (bull ${hm.bull}x, bear ${hm.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E', 'Cross-check', `Sep-28E EPS ₹${pe.metric.toFixed(2)}`, `${pe.mult}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pe.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, growth ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** P/E: Leela's own forward P/E since ${shortDate(WIN)} has a median of ${n1(HPE.med)}x; the same peers' P/Es moved ${pc(sectorDrPe)} (${CORE.map(s => `${shortName(s)} ${pc(drPe[s])}`).join(', ')}), which gives ${n1(peAfter)}x → ${pe.mult}x and ₹${n0(pe.value)}. That is ${pctv(pe.vsTarget)} against the target and ${pctv((pe.value / price - 1) * 100)} against the price. The DCF gives ₹${n0(dc.value)}; today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%. Three methods, one answer: the price is ahead of what we can justify. The DCF leaves out profits on the Dubai residences and any unsigned deal, so it is on the careful side.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EBITDA', `~${n0(perTurn)}`, `From ${hm.base}x to the ${n1(HEV.med)}x own median is worth ~₹${n0((HEV.med - hm.base) * perTurn)}`],
    ['Each 1 percentage point of margin in FY28-29E', `~${n0((SEG.hotel.revenue[1] + SEG.hotel.revenue[2]) / 200 * hm.base / sh)}`, `~₹${n0((SEG.hotel.revenue[1] + SEG.hotel.revenue[2]) / 200)} cr of EBITDA at ${hm.base}x`],
    ['The three ventures', `${n0(jvSep28 / sh)} at cost`, `At zero the target is ₹${jvZero.tp}; at 1.5x cost ₹${VAR3.find(v => /1\.5x/.test(v.name)).tp}`],
    ['New Delhi floor-area claim lost in full', `−${n0(313.5 / sh)}`, `Target ₹${far.tp}; not provided for in the accounts`],
    ['Net debt incl. leases at Sep-28E', `−${n0(ndSep28 / sh)}`, 'Capex of ₹500-600 cr a year plus ~₹180-190 cr a year into the ventures uses all the cash the hotels make'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Growth +2 points a year, margin +1 point, ${hm.bull}x. Even this is just below today's price.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${hm.base}x Sep-28E EBITDA.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Growth −3 points a year, margin −1.5 points, ${hm.bear}x, ventures at 70% of cost.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net line at Mar-27E (ventures at cost less net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. The ${n1(V.ke)}% rate is a WACC: 12.2% cost of equity on ~92% of capital, ~6.2% post-tax debt on ~8%` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed hotel peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs median since Sep-25', 'P/E (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'THELEELA' ? '**The Leela**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), pc(drEv[p.symbol]), n1(p.pe), p.roe + '%']), source: `Screener.in, scaled to the NSE close on ${ASOF_TXT}. Trailing P/E of Leela (${n1(PEERS.find(p => p.symbol === 'THELEELA').pe)}x) and its forward P/E on our FY28E (${n1(peNow)}x) are close because FY27 profit hardly grows. Chalet is shown but not used in the sector move` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: one of the best hotel companies in India, priced as if nothing will slip',
  blocks: [
    { callout: `**What you are buying:** five palaces and a resort that earn ${FY26.revparPremiumX}x the luxury market's RevPAR at a ~49% margin, the Leela brand, ten hotels on the way, little debt (1.6x EBITDA) and a team that delivers. EBITDA should grow ~${Math.round(X.ebitdaCagrFwd)}% a year to FY29E.` },
    { callout: `**What you are paying:** ${n1(evNow.ev)}x next-year EBITDA and ${n1(peNow)}x our FY28E EPS, against a median of ${n1(HEV.med)}x and ${n1(HPE.med)}x since Sep-2025, when other hotel stocks are ${Math.abs(Math.round(sectorDrEv))}% below theirs. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** 13 months is a thin history. If the market has simply settled on ~20x for the only listed pure luxury hotel company, the stock is a ${VAR2[0].rating}, not a ${rating}. Every broker we found is more positive than we are.` },
    { exhibit: { type: 'table', title: 'What would prove us wrong (the stock keeps rising)', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['RevPAR growth stays in the high teens through the season', 'Medium', 'Q2FY27 and Q3FY27 RevPAR; July data were strong (Delhi +26.6%)'],
      ['Dubai residences sell quickly and return the equity', 'Low-medium', 'Launch in 2027, prices and booking pace'],
      ['New deals at good prices, e.g. from Brookfield\'s hotels under the right of first offer', 'Medium', 'Price per key and funding; agreement runs to Sep-2027'],
      ['Hotel stocks return to their averages', 'Medium', `IHCL, EIH, Lemon Tree and ITC Hotels multiples; worth ~₹${n0(tpOf(hm.bull) - V.tp)} a share`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Travel shock: longer West Asia conflict or weak foreign arrivals', 'Medium', 'International guests were 42% of the five palaces\' revenue mix in Q1FY27; bear case {{scen.bear.tp|inr}}'],
      ['Trouble in one of the three big hotels', 'Low', 'Bengaluru, New Delhi and Chennai make ~70%+ of revenue'],
      ['Openings slip or cost more', 'Medium-high', 'The growth after FY28 depends on them; capex ₹1,700 cr over FY27-29E plus ~₹550 cr into ventures'],
      ['Dubai: reopening later than 2028, residences do not sell', 'Medium', `Larger losses; a write-down; the stakes are ₹${n0(jvSep28 / sh)} a share at cost`],
      ['Promoter sale or pledge call', 'Low-medium', 'Share price more than value; 55.91% of the company is pledged'],
      ['Court defeats (New Delhi floor area, GST)', 'Low-medium', 'Up to ~₹15 a share for the two, before costs'],
    ], source: 'Q1FY27 deck; AR FY26; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}. The stock last closed a week below ₹${n0(buyBelow)} in March 2026.`,
      `**Biggest swing factor:** the multiple, ~₹${n0(perTurn)} a share for each turn. This is a call on price, not on the hotels: we would like to own them cheaper.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'RevPAR, FY26', v: `₹${n0(FY26.revpar)}`, d: `+${FY26.revparGrowthPct}%; ${FY26.revparPremiumX}x the luxury market` },
      { k: 'EBITDA growth, FY26-29E', v: `${Math.round(X.ebitdaCagrFwd)}%`, d: `a year; Q1FY27 +${Q1.ebitdaGrowthPct}%` },
      { k: 'Forward EV/EBITDA now', v: `${n1(evNow.ev)}x`, d: `median ${n1(HEV.med)}x since Sep-25` },
      { k: 'Company pledged', v: '55.91%', d: 'for the promoters\' own loan' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
