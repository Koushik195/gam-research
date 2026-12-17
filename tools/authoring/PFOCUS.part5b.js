// Prime Focus report, part 5b: cross-checks, scenarios, DCF, peers (valuation, continued); risks & honest summary.
const X = require('./PFOCUS.ctx');
const { C, F, V, AS, A, n0, n1, n2, pc, pc1, ASOF_TXT, price, sh, mv, hm, pem, peS, PEERS, PE_SET, drEv, shortName, rating, buyBelow, sellAbove, ruleText, impliedX, impliedWacc, perTurn, E28, nd28, MINPCT, S, Q1, HEV, evNow, base, SC, median, BAL } = X;
const pe = mv('pe'), dc = mv('dcf'), w12 = S('w12'), w26 = S('w26'), own = S('own'), br = S('brahma'), ram = S('ram'), raise = S('raise');
const seg = AS.segments[0], perPt = (F.sales[1] + F.sales[2]) / 2 / 100 * hm.base * (1 - MINPCT) / sh;
const bearSotp = SC.bear.blend.methods.find(m => m.key === 'sotp').value, peerEvMed = median(X.SET.map(s => X.PR[s].evEbitda));

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(E28)} cr`, `${hm.base}x (bull ${hm.bull}x, bear ${hm.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(pe.metric)}`, `${pe.mult}x: the peer set's median trailing P/E`, '{{dcf.blend.methods.1.value|num}}', pc(pe.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `10-year cash flow, ${n1(V.ke)}% WACC, ${V.terminalGrowth}% growth after`, '–', '{{dcf.blend.methods.2.value|num}}', pc(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research. Cross-checks do not enter the target' } },
  { callout: `**What the cross-checks say.** Neither supports the share price. The P/E check gives the company the benefit of its peers' multiple (${pe.mult}x, the median of ${PE_SET.length} media and IT companies, most with net cash and steady profits) on our Sep-28E EPS of ₹${n2(pe.metric)}: ₹${n0(pe.value)}. The DCF, which counts the capital spending, lease renewals and working capital the business needs, gives ₹${n0(dc.value)}; on our cash flows the price of ₹${n0(price)} needs a discount rate of ${n1(impliedWacc)}%, about what a government bond pays. At ₹${n0(price)} the stock trades at ${Math.round(price / F.eps[1])} times our FY28E EPS.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on EBITDA', `~${n0(perTurn)}`, `The price needs ${n1(impliedX)}x; our rule gives ${hm.base}x; the post-swap window ${w12.h}x.`],
    ['Each 1 point of EBITDA margin', `~${n1(perPt)}`, `FY26 was ${n1(C.kpis.ebitdaMarginCo.FY26)}%, Q1FY27 ${Q1.marginPct}%; we use ${seg.marginPct[1]}%.`],
    ['Ramayana balances collected in full', `+${n0(ram.ps - base.ps)}`, 'Would cut net debt by ₹1,705 cr if not replaced by new working capital.'],
    ['₹3,000 cr of shares sold at ₹' + n0(price), `+${n0(raise.ps - base.ps)}`, 'Selling shares above our value adds to value per share for those who stay; it also shows what the board thinks of the price.'],
    ['Brahma AI at the round\'s price', `+${n0(br.ps - base.ps)}`, 'Takes the $2 billion at face value for 65.67%; target would be ₹' + n0(br.tp) + ', still a ' + br.rating + '.'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Growth +${AS.scenarios.bull.segments.grp.growthDelta} points a year, margin +${AS.scenarios.bull.segments.grp.marginDelta}; ${hm.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +${seg.growth.join('% / +')}%; margin ${seg.marginPct.join('% / ')}%; working capital grows with revenue; ${hm.base}x.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Growth ${AS.scenarios.bear.segments.grp.growthDelta} points a year, margin ${AS.scenarios.bear.segments.grp.marginDelta}; ${hm.bear}x. Enterprise value barely covers the debt: ₹${n1(bearSotp)} a share before rounding, which rounds to nil.`],
  ], source: 'GAM Research' } },
  { p: `A bear value of nil is not a forecast of failure. It says that at 23% margins and ${hm.bear}x, the business is worth about what it owes. That is what leverage does: with net debt near half of our enterprise value, each 10% change in enterprise value moves the equity by about 20%, in both directions. It is also why the bull case is more than twice the base.` },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'], ['Less: model net debt at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research; our model uses one discount rate, so beta is set to ${AS.dcf.beta} to give our WACC of ${n1(V.ke)}%; capex (with lease renewals) stays near ${AS.dcf.fadeCapexPctTo}% of revenue and the margin eases to ${AS.dcf.fadeMarginTo}%. The DCF does not deduct the settlement or outside holders (about ₹12 a share together)` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `The widened peer set (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Group', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs 5-yr median', 'P/E (x)', 'ROE'],
    rows: [...PEERS.map(p => [shortName(p.symbol), X.MEDIA.includes(p.symbol) || p.symbol === 'DEN' ? 'Media' : 'IT services', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.evEbitda > 0 ? n1(p.evEbitda) : 'n.m.', drEv[p.symbol] != null ? pc(drEv[p.symbol]) : 'not used', n1(p.pe), p.roe + '%']),
      { hl: true, cells: ['**Median**', '', '', '', '', `**${n1(peerEvMed)}**`, `**${pc1(X.sectorDrEv)}**`, `**${n1(peS.med)}**`, ''] },
      ['Prime Focus (trailing FY26)', 'Media', n0(price * sh), n0(A.sales[X.b]), n1(C.kpis.ebitdaMarginCo.FY26) + '%', n1((price * sh / (1 - MINPCT) + A.netDebt[X.b]) / A.ebitda[X.b]), '–', n0(price / A.eps[X.b]), n1(A.roe[X.b]) + '%']],
    source: `Screener.in, scaled to the NSE close on ${ASOF_TXT}. DEN Networks has more cash than market value, so its EV/EBITDA has no meaning (n.m.); it is used for P/E only, as in our Sun TV report. Prime Focus EV includes outside holders of DNEG` } },
  { callout: `**Why not simply use the peers' ${n1(peerEvMed)}x?** Because the house method starts from what investors have paid for this company, and for five years they paid a median ${n1(HEV.med)}x for a business with heavy debt, losses in most years and one strike-hit collapse. The peers are there to tell us how multiples in general have moved (down about 30%), not to lend Prime Focus their quality. A reader who thinks the company has changed for good should look at the re-rating rows in the sensitivity table; they still give a SELL.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good craft business carrying too much debt, at a price that already assumes the best outcome on Brahma, Ramayana and margins together',
  blocks: [
    { callout: `**What you are buying:** ${C.structure.dnegStakePct}% of DNEG, one of the leading makers of visual effects and animation, with an order book longer than a year, a cost base mostly in India, and EBITDA that we expect to grow about 8% a year from a record FY26; plus stakes in films and (after the September deal) a non-controlling ${C.brahma.after.dnegEconomicPct}% economic interest in Brahma AI.` },
    { callout: `**What you are paying:** ₹${n0(price)} a share, or ${n1(impliedX)}x Sep-28E EBITDA after counting debt and outside holders, against a five-year median of ${n1(HEV.med)}x; ${Math.round(price / F.eps[1])} times FY28E EPS. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. The size of the gap depends on the window (₹${n0(w12.tp)} to ₹${n0(w26.tp)} if the re-rating since the swap is accepted, ₹${n0(own.tp)} if the sector's fall is ignored, ₹${n0(br.tp)} with Brahma at its round price); the direction does not.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Ramayana earns enough to clear its balances', 'Unknown', 'Unbilled revenue and line-production balances in the September 2026 and March 2027 balance sheets; net debt'],
      ['Margins hold near 30% without FY26\'s one-off help', 'Low-medium', 'Q2 and Q3FY27 margins against 27.9% and 32.6% a year earlier'],
      ['Equity raised well above our value and used to repay debt', 'Medium', 'Terms of any issue under the ₹3,000 cr approval'],
      ['Brahma round completes and more money follows at the same price from investors at arm\'s length', 'Medium', 'Completion filing; Brahma\'s own revenue once disclosed'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Studios cut or delay films again', 'Medium', 'FY24 showed the pattern: EBITDA −74%. Bear case {{scen.bear.tp|inr}}'],
      ['Ramayana balances written down', 'Unknown', `Up to ₹${n0(BAL.ramayana.total)} cr against shareholders' equity of ₹${n0(BAL.FY26.equityOwners)} cr`],
      ['Refinancing terms or covenants tighten', 'Low-medium', 'Three-year loan taken in Q1FY27; terms not disclosed'],
      ['Share supply', 'Medium', '15.5 cr locked-in promoter shares are released over time; 43 cr shares were issued in the swap a year ago; a ₹3,000 cr issue would add about 12% to the count'],
      ['Another claim from the past', 'Low', 'The 2014 dispute cost ₹408 cr twelve years later'],
    ], source: 'AR FY26; filings; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [`**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`, `**Before rounding the value is ₹${n1(base.ps)} (${pc1(base.upRaw)}); the rating does not turn on the rounding.** We would buy below ~₹${n0(buyBelow)} and sell above ~₹${n0(sellAbove)} on today's numbers.`, `**Biggest swing factor:** the multiple. Each 1x is about ₹${n0(perTurn)} a share; the gap between our rule (${hm.base}x) and the price (${n1(impliedX)}x) is the whole argument.`, '**What we do not know:** Brahma\'s profit, the loan terms, and how Ramayana performs after its release. Each could move our numbers; none is in this report because none was public on 30-Sep-2026.'] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net debt incl. leases, Mar-2026', v: `₹${n0(A.netDebt[X.b])} cr`, d: `${n1(A.netDebt[X.b] / A.ebitda[X.b])}x a record EBITDA` }, { k: 'Owed by the Ramayana-related customer', v: `₹${n0(BAL.ramayana.total)} cr`, d: `${Math.round(BAL.ramayana.total / BAL.FY26.equityOwners * 100)}% of shareholders' equity` }, { k: 'FY26 EPS on today\'s shares', v: `₹${n2(A.eps[X.b])}`, d: `audited ₹${n2(C.fy26.epsBasic)} on fewer shares` },
      { k: 'Multiple the price needs', v: `${n1(impliedX)}x`, d: `five-year median ${n1(HEV.med)}x` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' }], source: 'GAM Research' } },
  ],
};
module.exports = { blocks, risks };
